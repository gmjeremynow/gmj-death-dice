# GM Jeremy's Death Dice

Classic Death Dice for [Dice So Nice!](https://foundryvtt.com/packages/dice-so-nice) in Foundry VTT: six-sided pip dice with a skull in place of the 1.

## Using them

Open the Dice So Nice! settings and pick one of the **Death Dice** presets under Dice Presets (Faces). They are grouped under "GM Jeremy's Death Dice". Every d6 you roll then shows as a Death Die; other dice keep the standard look. A skull is still a result of 1.

## Colorways

| Preset | Body | Pips and skull |
|---|---|---|
| Death Dice: Black / White | Black | White |
| Death Dice: Black / Yellow | Black | Yellow |
| Death Dice: White / Black | White | Black |
| Death Dice: White / Red | White | Red |
| Death Dice: Red / White | Red | White |
| Death Dice: Coral / Black | Coral | Black |
| Death Dice: Yellow / Black | Yellow | Black |
| Death Dice: Green / White | Green | White |
| Death Dice: Blue / White | Blue | White |
| Death Dice: Light Blue / White | Light blue | White |

## Requirements

- Foundry VTT v12 or later (verified on v14)
- Dice So Nice!

## Editing

Colors live in `scripts/colorways.json`. Run `python3 tools/build_faces.py` (needs Pillow) to redraw the faces and regenerate `scripts/colorways.js`.
