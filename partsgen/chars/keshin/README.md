# Keshin — full-body avatar production

Source artwork: `src.png` (user-provided reference).

## Locked visual design
- Dusty rose-pink long twin-tail hair fading to lavender and pale icy blue.
- Oversized burgundy/navy tartan head bow with white lace trim.
- Asymmetrical bangs: one vivid blue eye remains visible while the other is covered.
- Burgundy/navy tartan dress, white ruffles and puffed sleeves.
- Teal chest bow with red jewel; brown belt with gold compass-star buckle.
- Tartan thigh-high stockings, white ruffled bands and burgundy bows.
- Navy boots with gold buckles and small gold wing ornaments.
- Preserve the source pose, proportions, palette, linework and soft shading.

## Production order
1. Generate `00f_full` (full-body), `00_base` (head/shoulders) and `01_base_nohair` (same base with hair and head bow removed).
2. Review the three bases against `src.png`; record the accepted base with `PY review keshin base "..."`.
3. Run upscale and fullfit. Measure face/eye/mouth geometry from the accepted images; do not reuse template coordinates.
4. Generate `03_front_hair`, `04_back_hair`, and `11_neck_down`.
5. Design hair layers from the approved Keshin key visual. Separate head cap, asymmetric bangs, side locks, rear hair mass and twin-tail masses.
6. Generate eye/mouth key sheets and expression sheets; verify the eye actually visible in the source and avoid inventing a second visible eye.
7. Build, audit every layer, run the full pose regression, and approve only after visual review.

## Important
The source is square and the character nearly fills its height. The full-body workflow must preserve the entire bow, hands and boot soles. Keep the source image as the identity reference; generated images are production bases, not permission to redesign.

## Status
- [x] Source image present in repository.
- [x] Design constraints and production prompts prepared.
- [ ] Base images generated and approved.
- [ ] Hair/body layers generated and approved.
- [ ] Face keys measured and approved.
- [ ] Model built and regression-tested.
