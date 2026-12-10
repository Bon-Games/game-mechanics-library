---
{
  "id": "pickpocketing",
  "title": "Pickpocketing",
  "summary": "Steal an item directly from another character without being noticed, balancing the reward against the risk of discovery.",
  "categoryId": "stealth-detection",
  "subcategoryId": "stealth-detection-infiltration-evasion",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "The Elder Scrolls V: Skyrim Special Edition (Steam; core to a pickpocket-focused thief build)",
    "The Elder Scrolls Online (Steam; central to the optional Legerdemain crime loop)",
    "Kingdom Come: Deliverance II (Steam; core to a pickpocket-focused thief playstyle)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Kingdom Come Deliverance 2 pickpocketing guide, how to stealth pickpocket (2:59)",
      "creator": "Kibbles Gaming",
      "url": "https://www.youtube.com/watch?v=2XR6p2QZYh8"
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
      "notes": "Definition, scoped game examples, and gameplay reference researched and authored for this library; the starter name and classification are preserved unchanged."
    }
  ]
}
---

Pickpocketing transfers an item from another character's inventory to the player's through a covert attempt, rather than trade or looting a defeated target. The player chooses whether the reward justifies being caught; success can depend on character skills, positioning, timing, or a minigame, depending on the game.[1][7][10]

## Where it is used

Most useful in stealth RPGs, immersive simulations, and open-world crime systems. The example games support thief playstyles rather than requiring everyone to steal: Skyrim has a dedicated Pickpocket skill, ESO connects successful theft to Legerdemain progression, and Kingdom Come: Deliverance II uses a pouch-searching minigame.[1][7][10]

## Example

A guard carries a door key. You approach unseen and attempt to take it: success opens a non-combat route; discovery can trigger an alarm or arrest. Taking optional valuables adds temptation without changing the objective.

## Why developers use it

The following are design considerations, not requirements of every implementation:

- **Design:** Offer non-combat acquisition and thief role-play; make valuable targets compete with safety.
- **Development:** Coordinate inventory transfer, detection, witnesses, and crime reactions; clearly distinguish inspecting a pocket from actually stealing.
- **Production:** Reuse populated spaces for theft encounters, but budget for loot balancing, NPC reactions, and testing quest-critical items and repeated attempts.

## What the player sees and feels

A nearby target offers a theft prompt, inventory, or pouch interface; risk indicators and success/failure feedback make the gamble legible.[1][7][10] The intended feeling is nervous anticipation followed by relief or a scramble to recover—not a guaranteed emotional response.

## Gameplay reference

The 2:59 clip shows the in-game tutorial and hands-on pickpocketing, with no talking-head presentation. Around **2:00–2:20**, pouch interaction leads to a successful theft message. Metadata and sampled gameplay frames were checked; the entire clip was not watched.[10]

Store examples were checked through indexed official Steam listings/API purchase options; live checkout access was unavailable.[9][12][13]

## References

[1] [Bethesda: Skyrim manual, Pickpocketing and Crime (pp. 14–15)](https://assets.ctfassets.net/rporu91m20dc/1poliwondakI2QwKQMY2QI/b79ecee4541dd1ba7c7a85b453f0e9b2/manual_skyrim-le_pc_en-us.pdf)
[7] [ESO: Update 6 Justice System guide](https://elderscrollsonline.com/en-us/news/post/25041)
[9] [Steam: Kingdom Come: Deliverance II](https://store.steampowered.com/app/1771300)
[10] [Kibbles Gaming: pickpocketing gameplay guide](https://www.youtube.com/watch?v=2XR6p2QZYh8)
[12] [Steam: Skyrim Special Edition purchase data](https://store.steampowered.com/api/appdetails?appids=489830&l=english)
[13] [Steam: ESO purchase data](https://store.steampowered.com/api/appdetails?appids=306130&cc=us&l=english)
