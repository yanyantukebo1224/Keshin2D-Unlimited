# Keshin — dedicated full-body avatar

Source artwork: `src.png` (user-provided reference).

## Design lock
- Dusty pink twin-tail hair fading to lavender and icy blue.
- Oversized burgundy/navy tartan head bow with white trim.
- Asymmetric bangs: the image-left eye is mostly covered; the image-right blue eye remains visible.
- Burgundy/navy tartan dress, white ruffles, puffed sleeves, teal neck bow and red jewel.
- Brown belt with gold compass-star buckle.
- Tartan thigh-high stockings, white ruffled bands and burgundy bows.
- Navy buckle boots with gold wing ornaments.
- Preserve the original gentle expression, pose, palette, linework and full-body proportions.

## Production stages
1. Generate and approve `00f_full`, `00_base`, and `01_base_nohair` from the supplied source.
2. Run full-body fitting and 3x upscale; measure the face and eye boxes from the approved base images.
3. Generate `03_front_hair`, `04_back_hair`, and `11_neck_down`.
4. Define the layered hair geometry from the approved `00_base_3x`; do not copy Usagi's coordinates.
5. Generate eye/mouth key sheets and expression sheets; measure and verify them before model export.
6. Build, audit, calibrate, run full regression and approve the result.

## Safety against false completion
- Never use placeholder eye boxes or guessed facial coordinates for a final model.
- Never mark a generated sheet as independently rigged layers.
- Never export a release model until `PY ready keshin` succeeds and the user-approved visual review is recorded.

## Status
- [x] Source image uploaded and verified.
- [x] Initial generation prompts and design constraints prepared.
- [ ] Base full-body / face / no-hair references generated and approved.
- [ ] Hair key visual and layered hair geometry approved.
- [ ] Face, eye and mouth key sheets generated and measured.
- [ ] Body and outfit layers generated and rigged.
- [ ] Model built, audited and approved.
