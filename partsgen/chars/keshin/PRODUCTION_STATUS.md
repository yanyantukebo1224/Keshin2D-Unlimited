# Keshin production status

Branch: `feature/keshin-studio-desktop-site`

## Current checkpoint
The user-provided source is `partsgen/chars/keshin/src.png`. The previous initial config contained guessed face boxes and placeholder eye/mouth crops. Those values are not source-grounded and must not be treated as production geometry.

## Next batch
- Base set: 00f_full, 00_base, 01_base_nohair.
- After visual approval: 03_front_hair, 04_back_hair, 11_neck_down.
- Then hair key and layer geometry, eye/mouth sheets, body/outfit split, model export.

## Guardrails
- Never run the final model build before measured face boxes and approved layers exist.
- Keep all generated assets outside the source artwork; archive rejected attempts.
- Run one grouped validation/build after the complete base and layer batch, not after each prompt edit.
- Mark each stage complete only after the output exists and has been visually inspected.
- Firefly generation is currently blocked by Adobe connector URL allowlisting for the GitHub-hosted source image. Do not silently substitute unrelated text-to-image output.
