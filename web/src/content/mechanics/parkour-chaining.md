---
{
  "id": "parkour-chaining",
  "title": "Parkour Chaining",
  "summary": "Linking parkour moves into a continuous traversal sequence, using each landing or exit to set up the next move while limiting interruptions and lost speed.",
  "categoryId": "movement-traversal",
  "subcategoryId": "movement-traversal-momentum-vehicles",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Mirror's Edge Catalyst (Steam; core traversal system)",
    "Dying Light 2 Stay Human (Steam; core traversal and escape system)",
    "Ghostrunner (Steam; core movement through platforming and combat encounters)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Mirror's Edge Catalyst — Seb's Salute parkour chain (1:08; gameplay at 0:28–0:37)",
      "creator": "PowerPyx",
      "url": "https://www.youtube.com/watch?v=HzFy56mzNvw"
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
      "notes": "Definition, examples, and gameplay reference researched and authored for this library; the starter name and classification are preserved unchanged. Research links and verification limits appear in References."
    }
  ]
}
---

Parkour chaining connects traversal actions—such as vaults, wall runs, jumps, swings, and rolls—so that one move's exit leads directly into the next. The decision is not just which obstacle to cross, but how to approach it so the next transition remains possible. EA's movement breakdown explicitly describes advanced chains of wall runs, coils, and quickturns.[2] A chain need not have a combo counter or preserve exactly the same speed throughout.

## Where it is used

Typically used in first-person platformers, movement-focused action games, and open-world traversal or escape systems. The examples below make it central to getting around or surviving, rather than an occasional decorative animation.[3][5][7] Techland's parkour update describes momentum and chaining moves; Ghostrunner's achievements explicitly recognize consecutive wall runs without touching the ground.[8][9]

## Example

A runner uses a low obstacle as a springboard, wall-runs across a gap, then lands into a roll and keeps moving. Approaching at the wrong angle can miss the wall-run entry and force a slower recovery. This is an illustrative route, not a universal input sequence.

## Why developers use it

These are design considerations, not guaranteed outcomes:

- **Design:** Make route reading and timing matter; an easy path can coexist with a faster, harder chain.
- **Development:** Coordinate collision checks, input timing, camera motion, and animation transitions so a valid next move does not become an accidental stop.
- **Production:** Support multiple routes through reusable movement verbs, while budgeting level-design and QA time for move combinations, shortcuts, and failure recovery.

## What the player sees and feels

Success reads as continuous forward motion across obstacles instead of repeated stops and restarts. Clear surfaces, responsive transitions, and landing feedback can make the player feel fluent and in control; missed links create tension and invite another attempt. Camera movement needs restraint so speed feedback does not overwhelm readability or comfort.

## Gameplay reference

The 1:08 PowerPyx clip demonstrates a short traversal combo in Mirror's Edge Catalyst, rather than a presenter explaining it; the action is visible around 0:28–0:37.[6] Duration and embed eligibility were checked from YouTube metadata, and sampled gameplay frames were inspected—not continuous playback.

## References

Store examples were verified through indexed official Steam listings; direct store access failed, so live purchase availability was not checked. Techland's update and Steam achievements were also checked through indexed official text. EA's movement article and the video metadata were read directly.

[2] [EA / DICE: movement basics and advanced chains](https://www.ea.com/amp/news/movement-in-mirrors-edge-catalyst-the-basics)

[3] [Mirror's Edge Catalyst — Steam listing](https://store.steampowered.com/app/1233570/Mirrors_Edge_Catalyst)

[5] [Ghostrunner — Steam listing](https://store.steampowered.com/app/1139900/Ghostrunner)

[6] [PowerPyx: Seb's Salute gameplay](https://www.youtube.com/watch?v=HzFy56mzNvw)

[7] [Dying Light 2 Stay Human — Steam listing](https://store.steampowered.com/app/534380/Dying_Light_2_Stay_Human)

[8] [Techland: Good Night, Good Luck parkour update](https://dyinglightgame.com/news/update-1-11)

[9] [Ghostrunner — official Steam achievements](https://steamcommunity.com/achievements/1139900)
