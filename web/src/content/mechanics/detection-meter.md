---
{
  "id": "detection-meter",
  "title": "Detection Meter",
  "summary": "A visual gauge of an observer's growing awareness of the player, warning when continued exposure or suspicious behavior will trigger detection.",
  "categoryId": "stealth-detection",
  "subcategoryId": "stealth-detection-detection",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Dishonored (Steam; core feedback for stealth infiltration)",
    "Tom Clancy's Splinter Cell Blacklist Standard Edition (Steam; single-player stealth detection)",
    "Far Cry 6 Standard Edition (Steam; core to the stealth approach, not required for open combat)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Dishonored detection — peeking and guard awareness (0:17)",
      "creator": "JJ2",
      "url": "https://www.youtube.com/watch?v=J4IxMvXdf7Q"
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
      "notes": "Original definition and design commentary researched on 2027-01-01 using developer documentation and publisher rules. Example store listings inspected live. Video duration and embedding verified; sampled silent gameplay frames inspected, not continuous playback. Starter name, classification, and compilation provenance preserved."
    }
  ]
}
---

A detection meter visualizes an observer's growing awareness of the player. Exposure or suspicious behavior advances detection; reaching a recognition threshold can trigger pursuit or combat. The gauge reports the underlying perception system rather than performing its visibility checks. Breaking line of sight or backing away may stop buildup, but suspicion need not disappear immediately.[1][4]

Not every full-looking indicator means detection: in Dishonored, three pairs of white markers still indicate searching; their red state marks confirmed recognition.[9]

## Where it is used

Common in stealth-action games, immersive sims, and open-world shooters with infiltration routes. It supports their stealth decision loop, even when fighting openly is also valid.[3][4][6] The examples have live Steam purchase listings.[3][6][7]

## Example scenario

A guard glimpses the player crossing a doorway and a warning grows. The player can retreat behind the wall before recognition, then wait for suspicion to subside, or risk continuing toward the objective. Remaining exposed lets the warning reach the alert state and the guard engage.

## Why developers use it

- **Design:** Turn hidden AI perception into a readable risk and give players a chance to recover from a near miss.[1][4]
- **Development:** Keep gauge changes synchronized with enemy states; tune exposure, recognition, and decay so the display does not promise safety the AI will ignore.[1][4]
- **Production:** Budget joint AI, UI, and level-design playtests across cover layouts and difficulty settings. A reusable gauge still needs encounter-specific tuning; it is not a substitute for testing.[1]

## What the player sees and feels

A growing arc or accumulating markers warns of danger, followed by a distinct recognition cue and enemy response.[1][9] The intended feelings are tension while exposed, relief after escaping notice, and confidence in learning the rules. These design goals and production tradeoffs are editorial synthesis, not guaranteed reactions.

## Video reference

The 17-second gameplay clip shows peeking near guards; focus on **0:06–0:12**, when awareness markers escalate and a guard reacts with weapon drawn, before a reload. Duration and embedding were checked; selected silent gameplay frames were inspected, not continuous playback.[8]

## References

[1] [Martin Walsh: Blacklist perception and awareness, pp. 313–317](https://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter28_Modeling_Perception_and_Awareness_in_Tom_Clancy%27s_Splinter_Cell_Blacklist.pdf)
[3] [Steam: Splinter Cell Blacklist](https://store.steampowered.com/app/235600/Tom_Clancys_Splinter_Cell_Blacklist/?l=english)
[4] [Ubisoft: Improving Stealth in Far Cry 6](https://news.ubisoft.com/en-us/article/1coXQaIzFcbrESiapwUQJK/improving-stealth-in-far-cry-6)
[6] [Steam: Dishonored](https://store.steampowered.com/app/205100/Dishonored)
[7] [Steam: Far Cry 6](https://store.steampowered.com/app/2369390/Far_Cry_6)
[8] [JJ2: Dishonored detection gameplay](https://www.youtube.com/watch?v=J4IxMvXdf7Q)
[9] [Bethesda Support: Dishonored detection markers](https://help.bethesda.net/app/answers/detail/a_id/18224/~/how-do-the-detection-markers-work-that-appear-over-npc-%28non-playable-character%29)
