import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `1) Ladle out one-third (freeze, labelled 'salty'); replace with 750ml hot unsalted water. Simmer 5 minutes, then taste.
2) Add bulk that drinks salt: 400g rinsed canned beans or lentils, 200g diced potato or carrot, 100g small pasta. Simmer 10 minutes until tender.
3) Rebalance: 1 tablespoon lemon juice or vinegar, 2 tablespoons olive oil or butter, 1 teaspoon sugar. Taste again; add acid once more only if still harsh.
4) Serve over unsalted rice or thick toast, with yogurt or cream on top.
Skip the raw-potato trick; it barely helps. Why it works: dilution plus unsalted bulk lowers salt per spoonful, while acid and fat mute saltiness.`;

const dir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, 'utf8');
chmodSync(`${dir}/entry.txt`, 0o644);
console.log(entry);
console.log(`chars=${[...entry].length} words=${entry.trim().split(/\s+/).length}`);
