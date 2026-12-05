---
{
  "id": "resource-recycling",
  "title": "Resource Recycling",
  "summary": "Consume unwanted items or scrap to recover usable materials or a secondary resource for further crafting, upgrades, or trade.",
  "categoryId": "resources-inventory",
  "subcategoryId": "resources-inventory-resource-exchange",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Factorio: Space Age (Steam DLC; core to Fulgora's resource economy; requires Factorio)",
    "Raft (Steam; core to the Trading Post currency system, not mandatory for all survival play)",
    "Hardspace: Shipbreaker (Steam; core salvage-and-recycling economy)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "HOW TO GET TRASH CUBE | Raft Chapter 3 UPDATE (0:35 gameplay)",
      "creator": "Wilson Ng",
      "url": "https://www.youtube.com/watch?v=inAyh579hqg"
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

Resource recycling consumes unwanted items, obsolete equipment, or scrap and returns usable materials or another resource. The input disappears; the output feeds crafting, upgrades, or trade rather than simply clearing storage. It can reverse a recipe with losses or convert leftovers into a different resource, such as trading currency.[1][2]

## Where it is used

Common fits include survival crafting, factory automation, and salvage simulations: a surplus becomes an input instead of dead inventory. Recycling anchors Fulgora's resource economy, supplies Raft's Trading Posts, and makes ship dismantling economically productive in Hardspace: Shipbreaker.[2][3][4]

## Example

You have spare planks but need trading currency. Feed the planks into a recycler, let it process them, then collect Trash Cubes for the Trading Post. You gain purchasing power but give up materials that could have expanded your raft.[2]

## Why developers use it

These are design considerations, not guaranteed outcomes:

- **Design:** Give surplus loot a purpose and create a keep-versus-recycle decision. Tune recovery against crafting bonuses so repeated crafting and recycling cannot generate unlimited resources; Wube explicitly designed around this risk.[1]
- **Development:** Define accepted inputs, yields, processing costs, and output capacity. Make consumption and rewards consistent, including interrupted processing and full inventories.
- **Production:** Reuse existing items in a recovery loop, but budget for recipe balancing, readable feedback, and QA across item combinations; recycling is not free content.

## What the player sees and feels

Inputs disappear into a machine or processing station and useful outputs or credited value appear.[2][3] Clear feedback can make clutter feel valuable and recovery satisfying; opaque yields or accidental recycling can instead feel wasteful. Those feelings are intended possibilities, not universal player reactions.

## Gameplay reference

The **35-second Raft gameplay clip** shows material loading around **0:06–0:08** and Trash Cube pickup around **0:27–0:28**.[7] Duration and embedding were checked, and sampled gameplay frames inspected rather than continuous playback; the clip is not evidence of the full real-time processing delay. All three example games have live Steam purchase listings.[4][5][6]

## References

[1] [Wube: quality, ingredient recovery, and recycling-loop balance](https://factorio.com/blog/post/fff-375)

[2] [Redbeet: The Final Chapter — Recycler and Trading Posts](https://steamcommunity.com/games/648800/announcements/detail/3323107422495479398)

[3] [Blackbird Interactive: recovering and processing ship salvage](https://www.blackbirdinteractive.com/shipbreaker)

[4] [Factorio: Space Age — Steam listing and Fulgora overview](https://store.steampowered.com/app/645390/Factorio_Space_Age/?l=english)

[5] [Raft — Steam listing](https://store.steampowered.com/app/648800/Raft/?l=english)

[6] [Hardspace: Shipbreaker — Steam listing](https://store.steampowered.com/app/1161580/Hardspace_Shipbreaker/?l=english)

[7] [Wilson Ng: Raft Recycler gameplay](https://www.youtube.com/watch?v=inAyh579hqg)
