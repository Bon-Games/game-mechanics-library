---
{
  "id": "inventory-stacking",
  "title": "Inventory Stacking",
  "summary": "Inventory stacking groups compatible items of the same type into one counted inventory slot, up to a defined stack limit.",
  "categoryId": "resources-inventory",
  "subcategoryId": "resources-inventory-inventory",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Factorio (Steam; core to item storage and factory logistics)",
    "Terraria (Steam; core to gathering and crafting inventory)",
    "Stardew Valley (Steam; core to farm inventory and material storage)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "How to SPLIT ITEM STACKS in Terraria (Step by Step) — inventory demonstration (1:21)",
      "creator": "Answer ASAP",
      "url": "https://www.youtube.com/watch?v=0Ljw2lQeUWM"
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

Compatible items share a slot instead of each occupying their own.[1] A stack records their quantity; its maximum size can differ by item type.[8] Once it reaches that limit, additional items need another available slot.[1] Splitting or combining stacks redistributes quantities; Stardew Valley explicitly supports both operations.[2] This differs from physically piling objects or merging items into an upgraded item.

## Where it is used

Common in factory/logistics games, crafting sandboxes, and farming RPGs where players repeatedly collect materials. Stacks organize factory inventories, farm backpacks, and large supplies of crafting items.[1][2][12]

The example titles have live Steam purchase listings, checked December 17, 2026: Terraria,[3] Factorio,[4] and Stardew Valley.[5]

## Example

Suppose a nearly full backpack contains a partly filled wood stack. Collecting more wood fills that stack first; any excess needs a second slot. With no slot left, the player must store, use, or discard something before taking the remainder. Splitting off a small stack lets them hand over supplies without giving away their entire reserve.

## Why developers use it

The following are design and implementation considerations, not guaranteed outcomes:

- **Design:** Allow bulk gathering without making every pickup consume a slot. Tune stack caps to balance carrying convenience against preparation and return trips.
- **Development:** Define which items may combine, preserve their metadata and total quantities, and handle partial transfers consistently across pickup, crafting, storage, saving, and multiplayer.
- **Production:** Reuse one stack interface across many materials, while budgeting UI and QA for full inventories, incompatible variants, split controls, and overflow. Higher caps reduce housekeeping but can weaken storage-upgrade incentives.

## What the player sees and feels

Usually, an item icon carries a quantity counter. Combining compatible stacks frees slots; splitting one provides a smaller quantity to move or share.[1][2] Clear counts and transfer feedback can make a haul feel manageable; repeated overflow or awkward splitting can turn resource collection into menu work.

## Video reference

The 1:21 Terraria clip shows the inventory directly, with spoken instructions rather than a presenter. Around **0:31–1:01**, the player separates a wooden-chair stack into a remaining quantity and a cursor-held quantity.[11] Metadata and sampled gameplay frames were checked; the full clip was not watched continuously. Re-Logic's inventory changelog independently documents stack limits and accelerated item extraction.[12]

## References

[1] [Factorio Wiki — stacks, limits, and inventory slots](https://wiki.factorio.com/Stack)
[2] [Stardew Valley Wiki — inventory, splitting, and combining](https://stardewvalleywiki.com/Inventory)
[8] [Factorio developer documentation — item stack size](https://lua-api.factorio.com/latest/prototypes/ItemPrototype.html)
[11] [Answer ASAP — Terraria inventory demonstration](https://www.youtube.com/watch?v=0Ljw2lQeUWM)
[12] [Re-Logic — Labor of Love inventory improvements](https://forums.terraria.org/index.php?threads/terraria-labor-of-love-is-out-now.114357)

[3] [Terraria — Steam](https://store.steampowered.com/app/105600/Terraria)
[4] [Factorio — Steam](https://store.steampowered.com/app/427520/Factorio)
[5] [Stardew Valley — Steam](https://store.steampowered.com/app/413150/Stardew_Valley)
