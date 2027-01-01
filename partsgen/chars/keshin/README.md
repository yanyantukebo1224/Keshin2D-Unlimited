# Keshin — dedicated full-body avatar

Source artwork: `src.png` (user-provided reference).

## Locked design
- Dusty pink twin-tail hair with lavender / icy-blue gradient tips.
- Oversized burgundy/navy tartan bow with white trim.
- One blue eye clearly visible; the other is partly covered by sweeping bangs.
- Burgundy/navy tartan dress, white ruffles, puffed sleeves, teal neck bow and red jewel.
- Brown belt with gold compass-star buckle.
- Tartan thigh-high stockings, white ruffled bands and burgundy bows.
- Navy buckle boots with gold wing ornaments.
- Preserve the original gentle smile, delicate linework, palette and full-body proportions.

## Production plan
Follow `partsgen/MASTER_PROMPT.md`, `partsgen/WORKFLOW.md` and the stage documents in `partsgen/workflow/`. Use `usagi` as the full-body format-2 reference, not as an appearance reference.

The first generated approval image must be reviewed before any large batch. Then create the hair key visual and independently layered hair (head crown, left/right side locks, asymmetric bangs, back-head base, long left/right back hair). Body, sleeves, hands, skirt tiers, stockings and boots must be separately movable where the engine supports it.

Do not invent face/eye coordinates. Measure them from the accepted `00_base` and `01_base_nohair` outputs before populating the final boxes in `char.json`.

## Current status
- [x] Source image uploaded and verified.
- [ ] Base full-body and no-hair reference images generated and approved.
- [ ] Hair key visual and layers generated.
- [ ] Face, eye and mouth key sheets generated and measured.
- [ ] Body / outfit layers generated and rigged.
- [ ] Model built, verified and approved.

The final model is not complete until the full workflow and movement regression checks pass.
