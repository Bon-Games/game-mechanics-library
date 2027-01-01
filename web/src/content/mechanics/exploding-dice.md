---
{
  "id": "exploding-dice",
  "title": "Exploding Dice",
  "summary": "A qualifying die result triggers an extra roll without discarding the original result, allowing totals or successes to grow through a chain of bonus rolls.",
  "categoryId": "cards-dice-board-mechanics",
  "subcategoryId": "cards-dice-board-mechanics-dice-resolution",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Armello (Steam; core combat resolution)",
    "Dice Goblins Clicker (Steam; unlockable modifier in its core dice economy)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Armello Kingslayer with 50% exploding dice (2:57; historical gameplay)",
      "creator": "Minasojo Massiel",
      "url": "https://www.youtube.com/watch?v=TcIQBu8WLSo"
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

Exploding dice retain a qualifying result and immediately roll an additional die. Traditionally, rolling the highest face triggers another roll whose value is added; another maximum continues the chain. Unlike an ordinary replacement reroll, earlier results still count.[16] Symbol-based systems can instead retain a success and award a bonus die, with a game-defined limit on chaining.[11]

## Where it is used

Used in tabletop RPG resolution and digital board-game combat; it can also be an upgrade within an incremental game's dice economy.[4][11][14] Armello makes explosions part of combat; Dice Goblins Clicker advertises them as an unlockable skill, not a requirement for every roll.[11][14] Both have live Steam purchase listings.[12][13]

## Example

Suppose a six-sided die explodes on six. A roll of six earns another roll; a second six earns one more; a final two stops the chain. The total is fourteen, not two. This illustrates the additive rule, not a universal damage formula.[16]

## Why developers use it

- **Design:** Allow unlikely high outcomes and build synergies, but choose how much volatility tactical planning can tolerate. Armello introduced an Explode Pool tied to Spirit, or Rot for corrupted heroes, to limit chains while preserving their excitement.[11]
- **Development:** Resolve each bonus roll once, retain its contribution, and expose trigger and cap rules clearly. Test chained triggers, exhausted limits, and interactions with other roll modifiers.
- **Production:** A reusable resolution rule can support different abilities without separate combat systems; balance tuning and readable chain animations still require QA and pacing work.

The development and production points are editorial trade-offs, not measured savings.

## What the player sees and feels

The trigger face lights up, another die rolls, and existing results remain visible. The escalating sequence can create suspense and an underdog comeback; a long enemy chain can instead feel arbitrary. Clear result history and any remaining explosion allowance help players understand the outcome.

## Video reference

Watch **0:24–1:00** for chained blue dice and retained combat results. This silent 2016 gameplay predates Armello's 2018 Explode Pool change, so it illustrates the interaction, not today's chain limit.[15][11] Sampled gameplay frames were inspected; the whole clip was not watched.

## References

[4] [Roll20: Dice Reference (indexed official text; direct access blocked)](https://help.roll20.net/hc/en-us/articles/360037773133-Dice-Reference)
[11] [League of Geeks: Explode Pool rules and design rationale](https://steamcommunity.com/games/290340/announcements/detail/2857973322429162587)
[12] [Armello on Steam](https://store.steampowered.com/app/290340/Armello)
[13] [Dice Goblins Clicker on Steam](https://store.steampowered.com/app/4378260/Dice_Goblins_Clicker)
[14] [Dice Goblins Clicker: developer launch announcement](https://store.steampowered.com/news/app/4378260/view/540005249102906046)
[15] [Minasojo Massiel: Armello gameplay reference](https://www.youtube.com/watch?v=TcIQBu8WLSo)
[16] [AnyDice: exploding-die definition and variants](https://anydice.com/docs/function-library/explode)
