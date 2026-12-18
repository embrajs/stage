import { parseSync } from "vite";
import type { StageManifestEntry } from "../manifest.ts";

interface AstNode {
  readonly type: string;
  readonly [key: string]: unknown;
}

const WRAPPER_TYPES = new Set([
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSNonNullExpression",
  "ParenthesizedExpression",
]);

function unwrap(node: AstNode | null | undefined): AstNode | null {
  let cur = node ?? null;
  while (cur && WRAPPER_TYPES.has(cur.type)) {
    cur = cur.expression as AstNode;
  }
  return cur;
}

function collectTopLevelConsts(body: readonly AstNode[]): ReadonlyMap<string, AstNode> {
  const map = new Map<string, AstNode>();
  for (const stmt of body) {
    if (stmt.type !== "VariableDeclaration" || stmt.kind !== "const") continue;
    for (const decl of stmt.declarations as readonly AstNode[]) {
      const id = decl.id as AstNode;
      if (id.type === "Identifier" && decl.init) {
        map.set(id.name as string, decl.init as AstNode);
      }
    }
  }
  return map;
}

function resolveExpression(
  node: AstNode | null | undefined,
  consts: ReadonlyMap<string, AstNode>,
  seen: Set<string> = new Set(),
): AstNode | null {
  let cur = unwrap(node);
  while (cur?.type === "Identifier") {
    const name = cur.name as string;
    if (seen.has(name)) return null;
    const init = consts.get(name);
    if (!init) return null;
    seen.add(name);
    cur = unwrap(init);
  }
  return cur;
}

function evalStaticString(
  node: AstNode | null | undefined,
  consts: ReadonlyMap<string, AstNode>,
  seen: Set<string> = new Set(),
): string | null {
  const cur = resolveExpression(node, consts, seen);
  if (!cur) return null;
  if (cur.type === "Literal") {
    return typeof cur.value === "string" ? cur.value : null;
  }
  if (cur.type === "TemplateLiteral") {
    const quasis = cur.quasis as readonly AstNode[];
    const expressions = cur.expressions as readonly AstNode[];
    let out = "";
    for (let i = 0; i < quasis.length; i++) {
      out += (quasis[i].value as { cooked: string }).cooked;
      if (i < expressions.length) {
        const part = evalStaticString(expressions[i], consts, new Set(seen));
        if (part === null) return null;
        out += part;
      }
    }
    return out;
  }
  if (cur.type === "BinaryExpression" && cur.operator === "+") {
    const left = evalStaticString(cur.left as AstNode, consts, new Set(seen));
    const right = evalStaticString(cur.right as AstNode, consts, new Set(seen));
    return left !== null && right !== null ? left + right : null;
  }
  return null;
}

function getPropertyKey(prop: AstNode, consts: ReadonlyMap<string, AstNode>): string | null {
  if (prop.type !== "Property") return null;
  const key = prop.key as AstNode;
  if (prop.computed) {
    return evalStaticString(key, consts);
  }
  if (key.type === "Identifier") {
    return key.name as string;
  }
  if (key.type === "Literal" && (typeof key.value === "string" || typeof key.value === "number")) {
    return String(key.value);
  }
  return null;
}

export function extractStageManifestEntry(filename: string, code: string, stageId: string): StageManifestEntry | null {
  const parsed = parseSync(filename, code);
  if (parsed.errors.length > 0) return null;

  const body = parsed.program.body as unknown as readonly AstNode[];
  const consts = collectTopLevelConsts(body);
  const exportDefault = body.find((stmt) => stmt.type === "ExportDefaultDeclaration");
  if (!exportDefault) return null;

  const call = resolveExpression(exportDefault.declaration as AstNode, consts);
  if (call?.type !== "CallExpression") return null;

  const args = call.arguments as readonly AstNode[];
  const configObj = resolveExpression(args[0], consts);
  if (configObj?.type !== "ObjectExpression") return null;

  let titleProp: AstNode | undefined;
  let descProp: AstNode | undefined;
  let scenesProp: AstNode | undefined;

  for (const prop of configObj.properties as readonly AstNode[]) {
    if (prop.type !== "Property") return null;
    const key = getPropertyKey(prop, consts);
    if (key === "title") titleProp = prop.value as AstNode;
    else if (key === "description") descProp = prop.value as AstNode;
    else if (key === "scenes") scenesProp = prop.value as AstNode;
  }

  let title = stageId;
  if (titleProp) {
    const resolvedTitle = evalStaticString(titleProp, consts);
    if (resolvedTitle === null) return null;
    title = resolvedTitle || stageId;
  }

  let description: string | undefined;
  if (descProp) {
    const resolvedDesc = evalStaticString(descProp, consts);
    if (resolvedDesc === null) return null;
    const trimmed = resolvedDesc.trim();
    if (trimmed) description = trimmed;
  }

  const scenesObj = resolveExpression(scenesProp, consts);
  if (scenesObj?.type !== "ObjectExpression") return null;

  const scenes: string[] = [];
  for (const prop of scenesObj.properties as readonly AstNode[]) {
    const name = getPropertyKey(prop, consts);
    if (name === null || name.includes("/")) return null;
    scenes.push(name);
  }
  if (scenes.length === 0) return null;

  return {
    title,
    ...(description ? { description } : {}),
    scenes,
  };
}
