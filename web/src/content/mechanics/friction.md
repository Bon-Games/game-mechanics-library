---
{
  "id": "friction",
  "title": "Friction",
  "summary": "Contact resistance to relative sliding that determines whether surfaces grip or slip, shaping traction, braking, and movement control.",
  "categoryId": "physics-simulation",
  "subcategoryId": "physics-simulation-rigid-body-forces",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "BeamNG.drive (Steam; core to tyre grip and surface-dependent driving)",
    "Assetto Corsa Competizione (Steam; core to tyre-limited braking and cornering)",
    "Trackmania (Steam; core to surface-dependent handling, including ice tracks)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "BeamNG.Drive Ice Braking Test (Locked Wheels vs Cadence vs Threshold) (1:29)",
      "creator": "Serzari",
      "url": "https://www.youtube.com/watch?v=EBFpPAGEmPw"
    }
  ],
  "sources": [
    {
      "sourceId": "curated-starter",
      "url": "https://github.com/Bon-Games/game-mechanics-library",
      "creator": "Game Mechanics Library project",
      "license": "Original compilation; attribution preferred",
      "attribution": "Game Mechanics Library project. Curated list of common names. Category mapping is an original proposed taxonomy; names themselves are general terminology.",
      "licenseUrl": "",
      "accessedAt": "2026-11-07",
      "modified": false,
      "notes": "Original definition, design commentary, scoped game examples, and gameplay reference researched on 2026-12-14. Primary documentation read live; Steam availability checked through indexed official listings. Video metadata and sampled gameplay frames inspected, not continuous playback. Starter name, classification, and compilation provenance preserved; no third-party text copied."
    }
  ]
}
---

Friction is a contact interaction that opposes relative sliding between surfaces. Static friction provides grip before slipping; sliding friction resists motion once slipping occurs.[1][2] A common rigid-body model relates available friction to material coefficients and normal contact force; tyre simulations can add load, temperature, and slip-dependent behavior.[1][3] It is not generic velocity damping: contact friction requires touching surfaces, and ideal rolling without slipping need not slow an object by itself.[1]

## Where it is used

Central to driving and racing systems where players manage traction through braking, acceleration, and steering. The examples span simulated tyre behavior and arcade surface handling; they do not imply identical physics implementations.[2][3][7] Physics platformers and object-manipulation puzzles can also use contrasting grippy and slippery surfaces as design tools.

## Example scenario

On an icy bend, a player brakes too late and slides past the exit. Retrying with an earlier slowdown leaves enough grip to negotiate the turn. The challenge is managing contact, not merely selecting a lower speed stat.

## Why developers use it

- **Design:** Turn surface choice and controlled inputs into meaningful handling decisions; make a loss of grip learnable rather than arbitrary.
- **Development:** Tune contact materials and grip transitions separately from damping; test sliding, slopes, and surface boundaries.[1][2]
- **Production:** Reuse surface profiles across tracks, but budget for readable materials, vehicle tuning, and regression tests when handling changes.

## What the player sees and feels

The vehicle follows the intended line while gripping, then travels wider or slides when grip is insufficient. Skid feedback and, with compatible hardware, force feedback can help communicate that transition.[3] Intended feelings are tension near the limit and satisfaction from a controlled recovery; these design and production judgments are editorial synthesis, not guaranteed reactions.

## Gameplay reference

The embedded **1:29** gameplay comparison shows braking on ice: inspect **0:10–0:46** for moving approaches, brake inputs, continued sliding, and stopping outcomes.[8] Metadata and sampled frames were checked, not continuous playback. Treat this older demonstration as an illustration, not current-version stopping-distance data.

Steam examples were verified through indexed official listings showing purchase or free-play options; live store access was unavailable.[9][10][7]

## References

[1] [Box2D simulation: friction, damping, and rolling resistance](https://box2d.org/documentation/md_simulation.html)
[2] [BeamNG ground models: static and sliding grip](https://docs.beamng.com/modding/levels/level_formats/groundmodels)
[3] [KUNOS: Assetto Corsa Competizione v1.9 physics notes](https://assettocorsa.gg/wp-content/uploads/ACCv19-physics_notes.pdf)
[7] [Trackmania on Steam: surfaces and precision driving](https://store.steampowered.com/app/2225070/Trackmania)
[8] [Serzari: BeamNG ice braking gameplay comparison](https://www.youtube.com/watch?v=EBFpPAGEmPw)
[9] [BeamNG.drive on Steam](https://store.steampowered.com/app/284160/BeamNGdrive/?curator_clanid=7857)
[10] [Assetto Corsa Competizione on Steam](https://store.steampowered.com/app/805550/Assetto_Corsa_Competizione)
