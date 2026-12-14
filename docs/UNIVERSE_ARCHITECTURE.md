# AWEGame Universe — Architecture and Release Notes

## Product direction

AWEGame Universe is a static-first collection of original browser games. It is designed to run on the visitor's device and remain publishable as ordinary static files through GitHub Pages or Cloudflare Pages. The initial Universe release adds ten playable canvas worlds in `games/universe.html`.

## Ten playable worlds

| World | Core loop | Clear condition |
|---|---|---|
| SKYMASTER | Pilot, collect flight energy, avoid hazards | Reach 160 score |
| PORTAL ZERO | Explore a portal field and collect route nodes | Complete the route before the timer ends |
| ROBOT EMPIRE | Collect energy and activate build pads | Construct five units |
| SHADOW | Navigate a moving scan field and survive | Reach extraction time |
| DEEP UNKNOWN | Dive, collect luminous relics and avoid hazards | Collect 12 relics |
| NEON RUSH | Change lanes, boost and survive traffic | Survive the run |
| HANDS OF MAGIC | Aim and cast pulses while collecting star energy | Reach 150 score |
| WORLD ZERO | Explore the island and place structures | Build seven structures |
| LAST SIGNAL | Restore a damaged station by collecting power cells | Collect 10 energy cells |
| REALITY BREAK | Dodge anomalies and gather fragments | Collect 15 fragments |

The initial build is a playable 2D prototype collection, not a claim that all ten are full 3D productions. Each world has its own objective, scoring, hazards or interaction loop. The shared runtime keeps the experience small and static-hostable.

## Runtime architecture

- `games/universe.html`: self-contained Universe shell, responsive UI, canvas renderer, game state, input, and local save profile.
- `games.js`: curated local catalog entry for the Universe.
- Existing `engine/awe-engine.js`, `engine/awe-motion.js`, and the existing game pages remain intact.
- Existing Motion Flight 3D remains a separate experience and retains its four previously published modes: touch/keyboard, WebXR VR, body tracking, and hand tracking.

## Input and accessibility

- Keyboard: arrows or WASD; Space / Enter activates the action.
- Touch: on-screen directional and action controls.
- Pointer: tap/click the playfield to reposition in supported worlds.
- Device tilt: optional orientation input when the browser provides it. Sensor permissions and availability vary by browser and device.
- Responsive layout supports desktop, tablet, and mobile viewports.

The Universe release does not claim that camera-based body or hand tracking is implemented in every world. Camera inference remains associated with the existing Motion Flight 3D experience until each additional game has its own tested camera-control integration.

## Persistence and privacy

The initial Universe profile uses browser `localStorage` under `awe-universe-v1` for XP, scores, played-world IDs, and build counters. No account, server, database, Worker, Function, or cloud synchronization is required. Data stays in the current browser profile and may be lost if its site data is cleared.

## Static deployment

Publish the repository's configured static output as usual. The Universe is a regular HTML file and does not require a build step or runtime server. The game uses no mandatory external library or remote asset. Existing camera-based Motion Flight features may still require HTTPS, camera permission, model/CDN access, and compatible device/browser support.

## Quality gates for future releases

1. Every world must have a meaningful objective, a fail or completion state, and restart behavior.
2. Every world must be playable with keyboard and touch; optional sensors must have a fallback.
3. No camera permission before a player explicitly selects a camera mode.
4. All personal progress remains local unless a future separately reviewed sync design is approved.
5. Test at narrow mobile widths, desktop widths, keyboard-only navigation, touch input, pause/resume, restart, and local persistence.
6. Do not label a feature as camera AI, multiplayer, VR, or 3D unless that specific implementation has been built and tested.
