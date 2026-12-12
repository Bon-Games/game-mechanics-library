---
{
  "id": "destruction-physics",
  "title": "Destruction Physics",
  "summary": "Damage breaks objects or structural connections into physically simulated pieces, changing the environment and creating new gameplay possibilities.",
  "categoryId": "physics-simulation",
  "subcategoryId": "physics-simulation-material-world-simulation",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Teardown (Steam; destruction creates routes for heists)",
    "Instruments of Destruction (Steam; vehicle-driven demolition objectives)",
    "Besiege (Steam; siege-machine construction and physical destruction)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Instruments of Destruction - Launch Trailer | PS5 Games (1:06)",
      "creator": "PlayStation",
      "url": "https://www.youtube.com/watch?v=_68bkHzqaVo"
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
      "notes": "Definition, examples, and video reference researched and authored for this library; the starter name and classification are preserved unchanged."
    }
  ]
}
---

Destruction physics turns impacts or damage into broken objects or structural connections, then simulates the resulting pieces interacting with gravity and collisions. Fractures may be authored beforehand; their physical response need not be a fixed collapse animation. For gameplay, destruction can open routes, remove obstacles, or satisfy demolition objectives. It does not imply engineering-accurate stress simulation or that every surface is breakable. [1][2][3]

## Where it is used
Demolition sandboxes, vehicle-action games, and construction-based physics puzzles put breakage at the centre of play. Heist games can use it to let players make their own shortcuts instead of following predefined doors. [2][3][4]

## Example
In a hypothetical demolition puzzle, ram a tower's base rather than its roof. Broken sections detach and the remaining structure falls into a neighbouring target: choosing where to apply force matters as much as dealing damage.

## Why developers use it
These are design and production considerations, not guarantees:
- **Design:** Make the environment a tool, rewarding experimentation with attack angles, shortcuts, and chain reactions.
- **Development:** Keep fracture rules and collision feedback readable; budget active debris and test unstable or partly supported structures. Engine tools can cluster fragments to control simulation detail. [1]
- **Production:** Budget destructible-asset authoring and QA for broken routes and objectives. Reusable rules support varied outcomes, but do not remove level-design or performance work.

## What the player sees and feels
Walls split, sections tumble, and rubble changes the space around the player. Responsive motion can make impacts feel powerful and experiments rewarding; unclear breakability or unpredictable obstruction can instead feel unfair. These are intended experiences, not universal player reactions. [1][3]

## Gameplay reference
The embedded **1:06** trailer uses gameplay rather than a presenter. At **0:48–0:50**, a machine breaks into a tower's base and sections separate and move. Duration and embedding were checked; sampled gameplay frames were inspected, not continuous playback. [8]

The example games' core use is documented by their developers. [2][3][4] Steam purchase listings were checked through indexed official pages/API data because live store access failed; live checkout availability was not verified. [5][6][7]

## References
[1] [Epic Games: destruction systems and physical connections](https://dev.epicgames.com/documentation/en-us/unreal-engine/destruction-overview)
[2] [Teardown: official gameplay description](https://teardowngame.com/)
[3] [Radiangames: demolition gameplay and development history](https://radiangames.com/pkrg/instruments)
[4] [Spiderling Studios: Besiege](https://spiderlinggames.com)
[5] [Teardown on Steam](https://store.steampowered.com/app/1167630/Teardown/)
[6] [Instruments of Destruction on Steam](https://store.steampowered.com/app/1428100/Instruments_of_Destruction/)
[7] [Besiege on Steam](https://store.steampowered.com/app/346010/Besiege/)
[8] [PlayStation: Instruments of Destruction gameplay trailer](https://www.youtube.com/watch?v=_68bkHzqaVo)
