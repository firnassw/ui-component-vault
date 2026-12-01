// Validates every aiPrompt in registry.json against the strict format AND
// against its component source file, so a bad prompt can never ship silently.
// Run: npm run validate:prompts  (also runs automatically as the first step of `npm run build`)
// Exit code 1 = at least one prompt fails; the error list names the entry and the exact problem.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const registry = JSON.parse(readFileSync('registry.json', 'utf-8'));

const hexRe = /#[0-9a-fA-F]{3,8}\b/g;
const hexes = (s) => new Set([...(s.match(hexRe) ?? [])].map((h) => h.toLowerCase()));

function propsOf(src) {
  const m = src.match(/(?:interface|type)\s+\w*Props\s*(?:=\s*)?\{([^}]*)\}/);
  if (!m) return new Set();
  return new Set([...m[1].matchAll(/(\w+)\s*\?:/g)].map((x) => x[1]));
}

const failures = [];

for (const e of registry) {
  const issues = [];
  const p = e.aiPrompt ?? '';
  const src = readFileSync(e.path, 'utf-8');
  const words = p.split(/\s+/).filter(Boolean).length;

  if (words < 120 || words > 180) issues.push(`word count ${words} (must be 120-180)`);
  if (!p.startsWith('Output ONLY')) issues.push('must start with "Output ONLY"');
  if (!p.includes('Tailwind CSS v4')) issues.push('must mention "Tailwind CSS v4"');
  if (!p.includes(basename(e.path))) issues.push(`must mention its file name (${basename(e.path)})`);
  if (src.includes('lucide-react') && !p.includes('lucide-react'))
    issues.push('source imports lucide-react but the prompt does not mention it');
  const badHex = [...hexes(p)].filter((h) => !hexes(src).has(h));
  if (badHex.length) issues.push(`hex color(s) not found in source: ${badHex.join(', ')}`);
  const pr = propsOf(src);
  if (pr.size) {
    const missing = [...pr].filter((name) => !new RegExp(`\\b${name}\\b`).test(p));
    if (missing.length) issues.push(`prop(s) not mentioned: ${missing.join(', ')}`);
  }

  if (issues.length) failures.push({ id: e.id, issues });
}

if (failures.length) {
  console.error(`validate-prompts: ${failures.length} prompt(s) failed`);
  for (const f of failures) {
    console.error(`- ${f.id}:`);
    for (const i of f.issues) console.error(`    * ${i}`);
  }
  process.exit(1);
}

console.log(`validate-prompts: OK — all ${registry.length} prompts pass (120-180 words, strict format, colors & props match source)`);
