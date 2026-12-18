// A small first batch keeps the cost of a mistake low, so the
// formula targets twenty grams total at a familiar spray strength.
// Coffee and vanilla carry the largest shares because they define
// the character; the two white flowers sit just beneath them.
// Pear and pink pepper stay small so the opening lifts without
// turning sharp, while patchouli and cedarwood anchor the drydown.
// Every amount lands on a tenth of a gram, the finest step most
// kitchen scales show, so a beginner can weigh it as written.
// Let a finished blend rest a while before deciding whether it is done.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Kitchen Black Opium-inspired perfume, 20 g batch (about 24 ml)
Weigh on a 0.1 g kitchen scale into a clean glass jar:
Coffee absolute 0.7 g
Vanilla absolute 0.7 g
Jasmine absolute 0.4 g
Orange blossom absolute 0.4 g
Pear accord oil 0.3 g
Pink pepper essential oil 0.1 g
Patchouli essential oil 0.2 g
Cedarwood essential oil 0.2 g
Fragrance total: 3.0 g. Add perfumer's alcohol (96% ethanol) 17.0 g. Grand total: 20.0 g (15% fragrance).
Method: 1) Put patchouli, cedarwood, coffee and vanilla in jar first, then jasmine and orange blossom, then pear and pink pepper. 2) Pour in alcohol, swirl gently until mixed. 3) Pour into a dark glass spray bottle, cap tightly.
Maceration: rest 3 weeks in a cool dark cupboard; shake gently every few days. Rest 2 more days, then use. Scent softens and blends over time.
Safety: flammable, keep from flame/heat. Patch test first: spray inner elbow, wait 24 hours, do not use if red or itchy. Avoid eyes, broken skin; do not drink.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
