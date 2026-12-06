---
{
  "id": "dismantling",
  "title": "Dismantling",
  "summary": "Breaking an existing item or structure into reusable materials, consuming the original object rather than selling or storing it.",
  "categoryId": "crafting-building-automation",
  "subcategoryId": "crafting-building-automation-crafting",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Satisfactory (Steam; core to factory rebuilding)",
    "V Rising (Steam; part of the gear-and-crafting resource loop)",
    "Diablo IV (Steam; core to the loot-and-equipment crafting loop)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "How to Mass Dismantle and Filter in Satisfactory! — gameplay demonstration (0:48)",
      "creator": "Tips For Gamers",
      "url": "https://www.youtube.com/watch?v=GZww-AwnaCs"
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

Dismantling deliberately removes an existing item or structure and returns reusable materials. The player gives up the finished object to recover value: V Rising's Devourer breaks eligible gear into crafting materials, while Diablo IV's Blacksmith salvages equipment into material rewards.[2][13] In building games, the same teardown decision lets players revise an established layout; Satisfactory supports dismantling individual structures or entire blueprints.[19]

## Where it is used

Loot-driven action RPGs, survival-crafting games, and factory-building games use it within equipment progression or construction loops—not necessarily as the game's sole activity.[2][13][19] The three example games have purchase options in indexed official Steam listings or app data; live store access was blocked, so checkout availability was not verified.[17][20][18]

## Example

In a hypothetical crafting game, you replace an old sword, then dismantle it for metal needed by another recipe. You lose that sword and its resale opportunity; the recovered materials, rather than the finished weapon, remain available. Recovery rules need not reverse the original recipe exactly.

## Why developers use it

These are design and implementation considerations, not claims about the studios' internal decisions.

- **Design:** Give obsolete loot a purpose and make keeping, selling, or breaking it down competing choices. Building refunds can make layout experimentation less punishing.
- **Development:** Define eligible targets and yields; remove the object and grant its returns atomically. Handle full inventories, protected gear, and duplicate requests without item loss or duplication.
- **Production:** Reuse the material economy, but budget yield authoring, balance checks, and regression tests whenever new equipment or buildings are added.

## What the player sees and feels

Clear target highlighting, a confirmation or hold action, and visible material returns explain the exchange. The intended experience is relief at recovering value and control over a rebuild, balanced by caution about losing something useful.

## Video reference

The 48-second Satisfactory clip shows gameplay rather than a talking head. Around **0:42–0:45**, selected power poles disappear and material-return notifications appear.[9] Duration and embedding were metadata-checked; sampled gameplay frames were inspected, not continuous playback. This illustrates teardown and recovery, not an exact refund ratio.

## References

- [2] [Stunlock Studios: salvaging gear](https://guides.playvrising.com/hc/en-us/articles/28674859071517-How-to-Salvage-Gear-and-Items-in-V-Rising) — rules read through its [official article API](https://guides.playvrising.com/api/v2/help_center/en-us/articles/28674859071517.json); the webpage was security-blocked.
- [13] [Blizzard: Blacksmith salvage rules](https://news.blizzard.com/en-us/article/24244466/diablo-iv-patch-notes-2-5).
- [19] [Coffee Stain: Update 8 dismantling and filters](https://steamcommunity.com/games/526870/announcements/detail/3809543111554233638).
- [17] [Satisfactory: Steam purchase-option data](https://store.steampowered.com/api/appdetails?appids=526870) — indexed evidence.
- [20] [V Rising: Steam listing](https://store.steampowered.com/app/1604030/V_Rising?l) — indexed evidence.
- [18] [Diablo IV: Steam purchase-option data](https://store.steampowered.com/api/appdetails?appids=2344520&cc=us&l=en) — indexed evidence.
- [9] [Tips For Gamers: dismantling gameplay](https://www.youtube.com/watch?v=GZww-AwnaCs).
