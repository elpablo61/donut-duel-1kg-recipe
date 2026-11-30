import * as fs from "node:fs";
import * as path from "node:path";

const recipe = `1 KG HIGH-PROTEIN DONUTS — soft, golden, never greasy (makes ~30).

INGREDIENTS: 1000 g high-protein flour, 13 g yeast, 90 g sugar, 15 g salt, 3 eggs (150 g), 400 g warm milk (35°C), 80 g butter.

1. Mix flour, yeast, sugar and salt. Add eggs and milk; knead 10 min.
2. Add butter; knead 8 min more until smooth and stretchy.
3. Cover; proof 60 min at 28°C until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings, 3 cm hole; proof 30 min until puffy.
5. Fry at 170–175°C, 60–90 sec per side, until golden. Drain on a rack.
6. Cool 5 min; glaze while still warm.

TOPPINGS: (1) Vanilla glaze: whisk 200 g icing sugar + 60 ml milk + 1 tsp vanilla; dip the tops. (2) Cinnamon sugar: toss warm donuts in 100 g sugar + 8 g cinnamon.

TIPS: (1) Hold oil at 170–175°C — cooler oil makes greasy donuts. (2) Don't over-proof: pressed dough should spring back slowly, or donuts collapse. (3) Rest dough 15 min after mixing so strong flour relaxes; fry in small batches to keep the oil hot.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${recipe.length} chars)`);
