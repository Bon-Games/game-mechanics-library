---
{
  "id": "inventory-puzzle",
  "title": "Inventory Puzzle",
  "summary": "Solve a spatial or logical challenge by arranging, combining, or using carried items under inventory constraints.",
  "categoryId": "puzzle-problem-solving",
  "subcategoryId": "puzzle-problem-solving-construction-timing",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": ["Inventory Tetris"],
  "examples": [
    "Save Room - Organization Puzzle (Steam; packing and item-use puzzles)",
    "Backpack Hero (Steam; inventory placement drives combat builds)",
    "Save Room - The Merchant (Steam; packing and trading puzzles)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Save Room - Organization Puzzle - Level 32 (No Commentary) (0:53)",
      "creator": "Game Collection Hub",
      "url": "https://www.youtube.com/watch?v=_PZXYHxISMQ"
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

An inventory puzzle makes managing carried items a challenge to solve, not just a storage menu. Shaped objects may need to fit a restricted grid; using or combining items can free space, while placement rules can make one arrangement more effective than another.[1][2] A capacity limit alone is not the puzzle: the player must reason about a valid or useful configuration.

## Where it is used

Standalone organization/logic games make packing the main objective, sometimes adding purchases and sales to the solution.[1][3] Inventory-driven roguelikes make arrangement part of building an effective combat loadout.[2]

## Example

In a hypothetical packing level, a long weapon cannot fit the remaining gap. Rotate it, move smaller supplies aside, and load loose ammunition into its matching gun to remove an ammo box. The changed layout now fits the required gear; success depends on both placement and action order.

## Why developers use it

These are design considerations, not guaranteed benefits:

- **Design:** Turn limited space into meaningful planning: what fits, what can be consumed, and which placement improves the build.
- **Development:** Make occupied cells, legal rotations, item transformations, and placement effects explicit. Support reversible moves and clear rejection feedback so interface friction does not become the challenge.
- **Production:** Recombine item shapes and rules into new puzzles, but budget for solvability checks, readable icons, and mouse/controller usability testing.

## What the player sees and feels

The reference shows a shaped inventory grid, an item staging area, and highlighted selections. At **0:31–0:45**, weapons are rotated and packed, the staging area empties, and “Finish Level” appears.[5] The intended feeling is a shift from cramped uncertainty to the satisfaction of making everything fit; unclear placement feedback can instead feel like busywork.

## Gameplay reference

The **53-second** clip is gameplay without commentary. Duration and embedding were checked through YouTube metadata; sampled gameplay frames were inspected, not continuous playback.[5]

## References

Store descriptions were checked through indexed official Steam listings because live store access failed; current checkout availability was not independently confirmed.[1][2][3]

[1] [Save Room — rules and Steam listing](https://store.steampowered.com/app/1955330/Save_Room__Organization_Puzzle)

[2] [Backpack Hero — placement rules and Steam listing](https://store.steampowered.com/app/1970580/Backpack_Hero)

[3] [Save Room: The Merchant — rules and Steam listing](https://store.steampowered.com/app/2326020/Save_Room__The_Merchant)

[5] [Game Collection Hub — Save Room Level 32 gameplay](https://www.youtube.com/watch?v=_PZXYHxISMQ)
