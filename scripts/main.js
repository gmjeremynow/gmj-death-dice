import { COLORWAYS } from "./colorways.js";

const MODULE_ID = "gmj-death-dice";
const GROUP = "GM Jeremy's Death Dice";
const FACES = `modules/${MODULE_ID}/faces`;

/*
 * Death Dice: pip d6s with a skull in place of the 1, in the classic colors.
 * Each colorway is its own Dice So Nice! preset, listed together under
 * "GM Jeremy's Death Dice" in Dice Presets (Faces). Only the d6 changes;
 * other dice in those presets use the standard look.
 * Faces are drawn by tools/build_faces.py.
 */
Hooks.once("diceSoNiceReady", async (dice3d) => {
  for (const cw of COLORWAYS) {
    const id = `${MODULE_ID}-${cw.key}`;
    dice3d.addSystem({ id, name: `Death Dice: ${cw.name}`, group: GROUP }, "default");
    dice3d.addColorset({
      name: id,
      description: `Death Dice ${cw.name}`,
      category: GROUP,
      foreground: cw.ink,
      background: cw.body,
      outline: cw.body,
      edge: cw.body,
      texture: "none",
      material: "plastic",
      visibility: "hidden"
    }, "default");
    await dice3d.addDicePreset({
      type: "d6",
      labels: [1, 2, 3, 4, 5, 6].map(n => `${FACES}/${cw.key}/${n}.png`),
      system: id,
      colorset: id
    });
  }
});
