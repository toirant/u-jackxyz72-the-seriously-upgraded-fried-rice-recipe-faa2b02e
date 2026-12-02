// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete fried rice recipe to $OUTPUT_DIR/entry.txt
// (default /output). Gate: UTF-8 text, 1-1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `GOLDEN BUTTER-MISO FRIED RICE
Brown butter, white miso, gochujang: plain rice turned smoky, savoury, glossy.

SERVES 2
Rice: 3 cups day-old jasmine rice.
Sauce: 1 tbsp soy, 1 tbsp white miso, 1 tsp gochujang, 1 tsp sesame oil, 1/2 tsp sugar.
Protein: 150g diced chicken thigh.
Veg: 1/2 cup peas, 1/2 cup diced carrot, 3 spring onions.
Egg: 2, beaten.
Aromatics: 3 garlic cloves, 1 tbsp ginger, 1 tbsp butter.

COOK (10 MIN)
1. Highest heat, 1 tbsp oil; chicken 3 min till browned. Remove.
2. Butter in; garlic, ginger, white onion parts, 30 sec.
3. Egg in; scramble 30 sec.
4. Rice in; press flat, char 1 min, toss. Repeat twice.
5. Sauce over rice; toss 1 min till glistening.
6. Chicken, peas, carrot in, 1 min. Off heat; sesame oil, green onions.

VARIATIONS: Prawn + chilli crisp, oyster sauce for miso. Veggie: smoked tofu + mushrooms.

TIPS: 1) Day-old cold rice only — warm rice steams and clumps. 2) Never crowd the pan — fry in batches. 3) Sauce on the rice, not the pan, so it caramelises.`;

// Self-check the gate exactly as the sealed scorer does: 1-1000 chars, not whitespace-only.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}

// Never delete the output dir: the grader mounts it and runs as an
// unprivileged user, so removing it would throw EBUSY/EACCES. mkdir -p only.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
