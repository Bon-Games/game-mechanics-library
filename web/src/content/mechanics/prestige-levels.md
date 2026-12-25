---
{
  "id": "prestige-levels",
  "title": "Prestige Levels",
  "summary": "Ranks earned by restarting a capped leveling track, trading selected progress for a lasting prestige tier and rewards.",
  "categoryId": "progression-customization",
  "subcategoryId": "progression-customization-character-growth",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Call of Duty: Black Ops 6 (Steam; optional career progression)",
    "Call of Duty: Black Ops III — Zombies Chronicles Edition (Steam; optional multiplayer career progression)",
    "Killing Floor 2 (Steam; optional perk progression)"
  ],
  "relatedIds": ["prestige", "leveling", "meta-progression"],
  "videos": [
    {
      "title": "Black Ops 6: How to Prestige (0:43; in-game menu walkthrough)",
      "creator": "CerealOverdrive",
      "url": "https://www.youtube.com/watch?v=ysrZfwWBYQM"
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

Prestige levels record successive passes through a capped progression track. In the classic reset-based form, an eligible player chooses to restart leveling and re-earn selected unlocks while advancing a lasting prestige rank and receiving rewards. The reset affects specified progression, not necessarily the whole account.[1][3]

## Where it is used

Multiplayer FPS career systems and cooperative shooters with persistent class or perk leveling. Prestige is an optional extension of those central progression systems, not a requirement for winning a match.[1][3][10]

## Example

A player completes level 55, chooses the next prestige, and returns to level 1 with a new emblem. They must re-earn level-gated equipment but keep weapon camos; a permanent-unlock token can preserve access to a favorite item. This illustrates Black Ops 6's reset rules, not a universal retention policy.[1]

## Why developers use it

Design and production considerations:

- **Design:** Offer another long-term goal and a visible status marker, with a choice between keeping current access and restarting the climb.
- **Development:** Separate resettable XP/unlocks from retained rewards; make the confirmation explicit and test persistence, entitlement exceptions, and duplicate reward prevention.
- **Production:** Reuse an established leveling track, while budgeting for reward art, pacing, and reset-state QA. Repetition can feel like lost progress rather than fresh content.

## What the player sees and feels

A capped XP track, reset warning, new prestige emblem, and renewed unlock milestones make the tradeoff visible.[1][3] The intended appeal is recognition and a fresh goal; temporarily losing familiar equipment can instead feel restrictive.

## Game and video references

The Steam examples are scoped to career/perk progression. Black Ops III's linked listing offers full-game editions as well as a limited Multiplayer Starter Pack; the example specifies a full-game edition.[4][5][6] Killing Floor 2 applies the reset to a level-25 perk, returning it to level 0 for XP and cosmetic/currency rewards.[10]

The **43-second in-game walkthrough** shows the level-55 before-state, prestige confirmation, and awarded Prestige 1 emblem; see **0:29–0:43** for the operation and result. Verification used sampled gameplay frames, not continuous playback.[9]

## References

[1] [Activision: Black Ops 6 progression and reset rules](https://support.activision.com/black-ops-6/articles/progression-in-black-ops-6)
[3] [Activision: Black Ops III Prestige Mode](https://support.activision.com/uk/en/call-of-duty--black-ops-iii/articles/prestige-mode-in-call-of-duty-black-ops-iii)
[4] [Steam: Black Ops 6](https://store.steampowered.com/app/4384550/Call_of_Duty_Black_Ops_6)
[5] [Steam: Black Ops III editions](https://store.steampowered.com/app/311210)
[6] [Steam: Killing Floor 2](https://store.steampowered.com/app/232090/Killing_Floor_2)
[9] [CerealOverdrive: Black Ops 6 prestige walkthrough](https://www.youtube.com/watch?v=ysrZfwWBYQM)
[10] [Tripwire's Steam announcement: perk prestige](https://steamcommunity.com/games/232090/announcements/detail/1649887617641253861)
