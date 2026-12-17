/**
 * Fails when a composition's inline defaultProps in src/Root.tsx drift from
 * defaultMatchData (src/data/matchData.ts).
 *
 * Root.tsx keeps its props as plain object literals so Remotion Studio can
 * save edits back to the file. This check keeps them in step with the one
 * canonical data object. Intended differences are listed in OVERRIDES.
 *
 *   npm run check:props
 */
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import ts from "typescript";

const ROOT = new URL("../src/Root.tsx", import.meta.url);
const { defaultMatchData, MatchDataSchema, HeroFilmSchema } = await import(
  new URL("../src/data/matchData.ts", import.meta.url).href
);

/** Keys a composition may set differently from defaultMatchData, and to what. */
const OVERRIDES = {
  "HeroFilm-9x16": {
    beatSync: "off",
    beatSnapFrames: 8,
    repaceReachFrames: 24,
  },
  "MatchdayPoster-4x5": {
    playerImage: "assets/portraits/player-2.png",
    accentColor: "#7B2CBF",
  },
  "ScoreGraphic-1x1": { event: "fulltime" },
  "GoalUpdate-4x5": { event: "goal" },
};

/** Compositions validated against a schema that extends MatchDataSchema. */
const HERO_SCHEMAS = { "HeroFilm-9x16": HeroFilmSchema };

/** Compositions that do not take MatchData (checked for literal props only). */
const NOT_MATCH_DATA = new Set(["StudioWalkthrough-16x10"]);

/** Evaluates a literal-only expression: objects, arrays, strings, numbers, booleans. */
const literal = (node, where) => {
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)) {
    return literal(node.expression, where);
  }
  if (ts.isObjectLiteralExpression(node)) {
    const out = {};
    for (const prop of node.properties) {
      if (!ts.isPropertyAssignment(prop)) {
        throw new Error(
          `${where}: only plain "key: value" properties are allowed (Studio cannot save spreads or shorthand)`,
        );
      }
      out[prop.name.getText().replace(/^["']|["']$/g, "")] = literal(
        prop.initializer,
        where,
      );
    }
    return out;
  }
  if (ts.isArrayLiteralExpression(node))
    return node.elements.map((e) => literal(e, where));
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);
  if (
    ts.isPrefixUnaryExpression(node) &&
    node.operator === ts.SyntaxKind.MinusToken
  ) {
    return -literal(node.operand, where);
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  throw new Error(
    `${where}: "${node.getText()}" is not a literal (Studio cannot save it)`,
  );
};

const source = ts.createSourceFile(
  "Root.tsx",
  readFileSync(ROOT, "utf8"),
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX,
);
const found = new Map();
const visit = (node) => {
  if (
    ts.isJsxSelfClosingElement(node) &&
    node.tagName.getText() === "Composition"
  ) {
    const attr = (name) =>
      node.attributes.properties.find(
        (p) => ts.isJsxAttribute(p) && p.name.getText() === name,
      );
    const id = attr("id")?.initializer?.text;
    const expr = attr("defaultProps")?.initializer?.expression;
    if (!id) throw new Error("A <Composition> has no string id");
    if (!expr) throw new Error(`${id}: no defaultProps`);
    found.set(id, literal(expr, id));
  }
  ts.forEachChild(node, visit);
};
visit(source);

const problems = [];
for (const [id, props] of found) {
  if (NOT_MATCH_DATA.has(id)) continue;
  const expected = { ...defaultMatchData, ...(OVERRIDES[id] ?? {}) };
  for (const key of new Set([
    ...Object.keys(expected),
    ...Object.keys(props),
  ])) {
    if (!isDeepStrictEqual(props[key], expected[key])) {
      problems.push(
        `${id}.${key}: Root.tsx has ${JSON.stringify(props[key])}, expected ${JSON.stringify(expected[key])}`,
      );
    }
  }
  const { event, ...matchData } = props;
  const parsed = (id in HERO_SCHEMAS ? HERO_SCHEMAS[id] : MatchDataSchema).safeParse(matchData);
  if (!parsed.success)
    problems.push(
      `${id}: fails MatchDataSchema: ${parsed.error.issues.map((i) => i.path.join(".") + " " + i.message).join("; ")}`,
    );
}
for (const id of Object.keys(OVERRIDES)) {
  if (!found.has(id))
    problems.push(`${id}: listed in OVERRIDES but not in Root.tsx`);
}

if (problems.length) {
  console.error(
    `Root.tsx defaultProps drift from defaultMatchData:\n  ${problems.join("\n  ")}`,
  );
  console.error(
    "Update Root.tsx (or OVERRIDES in scripts/check-root-props.mjs if the difference is intended).",
  );
  process.exit(1);
}
console.log(
  `Root.tsx defaultProps match defaultMatchData (${found.size - NOT_MATCH_DATA.size} match-data compositions; ${NOT_MATCH_DATA.size} other).`,
);
