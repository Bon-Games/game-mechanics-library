---
{
  "id": "procedural-relationships",
  "title": "Procedural Relationships",
  "summary": "Characters form and change social bonds through traits, shared events, and simulation rules rather than fixed character pairings.",
  "categoryId": "narrative-dialogue-social",
  "subcategoryId": "narrative-dialogue-social-social-simulation",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Wildermyth (Steam; central to generated heroes, story events, and combat bonds)",
    "RimWorld (Steam; core colonist social simulation and emergent storytelling)",
    "Dwarf Fortress (Steam; part of the central dwarf social simulation, including scholar apprenticeships)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Wildermyth: Console Edition - Official Announcement Trailer (1:57; relationship outcomes at 1:23-1:26)",
      "creator": "GameTrailers",
      "url": "https://www.youtube.com/watch?v=w8UE5TaOpgU"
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

**Procedural relationships** determine who becomes friends, lovers, rivals, or another social connection through reusable rules applied to characters and their experiences. Traits, compatibility, shared activities, and events can create or change persistent bonds without a fixed pairing written for every character. Authored dialogue and player choices can still participate; procedural does not mean entirely random or free of scripts.[4][7][13]

## Where it is used

Common fits are colony-management and life simulations, and party RPGs built around generated characters. Bonds can affect behavior, story opportunities, or tactical cooperation without requiring every player to pursue romance.[2][4][10] Dwarf Fortress also supports scholar-apprentice relationships formed through research discussions.[3][6]

## Example

Two incompatible adventurers repeatedly undertake jobs and battles together. Their growing connection can become a rivalry rather than a romance; when one lands a critical hit, the rival gains a better chance to answer with one. The player now has a tactical reason to field this troublesome pair together. This illustrates Wildermyth's personality-driven rivalries and combat bonuses, not a universal rule for every game.[4]

## Why developers use it

These are design and implementation considerations, not guaranteed benefits:

- **Design:** Make party composition and shared experiences produce personal stakes and different stories across playthroughs.
- **Development:** Track pairwise state and eligibility consistently; expose why bonds changed, and test death, separation, conflicting relationships, and save/load behavior.
- **Production:** Recombine characters and reusable encounters instead of writing every possible pairing, while budgeting for coherent dialogue, localization, and many interacting states.

## What the player sees and feels

Relationship icons, social panels, event messages, and changed interactions make otherwise hidden connections readable. Wildermyth distinguishes friendship, romance, and rivalry and gives them different combat benefits; RimWorld lets colonists' opinions lead to love, marriage, infidelity, or fights.[4][7] The intended feeling is attachment and surprise: these are *my* characters with a shared history, although unexplained changes can instead feel arbitrary.

## Gameplay reference

The **1:57** trailer embeds actual gameplay and story panels rather than a presenter explanation. Around **1:23-1:26**, its montage shows named heroes receiving romance and rivalry outcomes. Sampled frames were inspected; the edits do not establish one uninterrupted relationship-generation sequence.[11]

Steam examples were checked through indexed official listings because direct store access failed; live checkout availability was not verified.[2][3][10]

## References

[2] [RimWorld — Steam listing](https://store.steampowered.com/app/294100/RimWorld)
[3] [Dwarf Fortress — Steam listing](https://store.steampowered.com/app/975370/Dwarf_Fortress)
[4] [Wildermyth Wiki — relationship rules and benefits](https://wildermyth.com/wiki/Relationship)
[6] [Bay 12 Games — 2015 development log; scholar apprenticeships, August 20](https://www.bay12games.com/dwarves/dev_2015.html)
[7] [Ludeon Studios — RimWorld's colonist relationships](https://rimworldgame.com)
[10] [Wildermyth — Steam listing](https://store.steampowered.com/app/763890/Wildermyth?curator_clanid=27077521&snr=1_1056_4_1056_1057)
[11] [GameTrailers — Wildermyth console announcement](https://www.youtube.com/watch?v=w8UE5TaOpgU)
[13] [Wildermyth Wiki — encounter eligibility, choices, and outcomes](https://wildermyth.com/wiki/Modding_encounter_choice)
