# Keshin Studio desktop app

This is the Tauri 2 desktop shell for the existing Keshin2D Unlimited viewer.

## Current milestone

- Opens the existing viewer in a native Windows/macOS window.
- Keeps the current WebGL2 renderer, model format, camera tracking, expressions and OBS URL workflow.
- Uses the system WebView rather than bundling a separate Chromium runtime.
- Does not upload camera frames or microphone audio; the existing viewer processes them in the browser context.

## Build

Requirements: Rust stable, Node.js 22+, and the platform build tools required by Tauri 2.

```sh
cd desktop
npm install
npm run build
```

The first release is a desktop wrapper, not a replacement for the avatar engine. In particular, full-body and hand landmarks are not yet wired into avatar rig parameters by the upstream viewer; the current repository README describes them as diagnostic overlays. That work belongs in a later engine milestone and must be tested separately on real cameras.

## Camera permissions

The app requests camera access only when the viewer's camera mode is started. macOS builds must include a camera usage description in the application Info.plist before distribution. Verify the permission prompt on a real Mac before calling the release production-ready. Microphone permission is requested only when mic lip-sync is enabled.

## Planned milestones

1. Native desktop shell and CI artifacts.
2. First-run camera/microphone permission UX and device selection.
3. Full-body pose landmarks mapped to the avatar torso/arms/legs.
4. Hand tracking mapped to hand/arm pose parameters.
5. Stream output options and polished onboarding.
