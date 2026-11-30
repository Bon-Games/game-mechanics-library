---
{
  "id": "set-collection",
  "title": "Set Collection",
  "summary": "Collect items into rule-defined combinations whose membership or size determines their value, rewards, or playable actions.",
  "categoryId": "cards-dice-board-mechanics",
  "subcategoryId": "cards-dice-board-mechanics-draft-collections",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Jaipur: the board game (Apple App Store; collect matching goods for sales and set-size bonuses)",
    "Ticket to Ride (Steam; collect matching Train Car cards to claim routes)",
    "Rummikub (Google Play; form number groups and same-color runs to empty the rack)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "JAIPUR for android card game — gameplay (3:39; matching-goods sale around 1:30–1:35)",
      "creator": "game4you",
      "url": "https://www.youtube.com/watch?v=AW9LSeUF8es"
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

Set collection makes an item's usefulness depend on the combination it belongs to, not just on owning it. A set may require matching items, different types, or an ordered sequence; completing or enlarging it can earn points or enable a move.[1][6][8] Merely accumulating unrelated collectibles is not enough: the grouping must affect the rules.

## Where it is used

Common in card, tile, and tabletop strategy games and their digital adaptations, often alongside drafting, trading, or hand management. Core uses include selling matching goods, spending matching cards on routes, and melding numbered tiles.[2][6][8]

## Example

In a hypothetical trading game, you hold two spice cards. Taking a third lets you sell all three for a set bonus; selling now frees hand space but forgoes that bonus. Waiting risks an opponent taking the remaining high-value sale tokens. This illustrates the timing tradeoff in Jaipur's matching-goods sales.[2]

## Why developers use it

The following are design considerations, not guaranteed outcomes:

- **Design:** Give each draw a contextual value and create choices between finishing one set, diversifying, and cashing in before an opponent.
- **Development:** Make membership, thresholds, wildcards, and consumption explicit; test overlapping sets and ensure previews agree with final scoring.
- **Production:** Recombine a small item vocabulary into many objectives, while budgeting for legible symbols, tutorials, and balancing item supply against set rewards.

## What the player sees and feels

Distinct item symbols, grouped cards or tiles, and clear reward previews should make missing pieces and legal combinations readable without color alone. Finding the last useful item can bring anticipation and satisfaction; scarce draws or rival claims can create tension, but prolonged near-complete sets can feel frustrating.

## Gameplay reference

The embedded **3:39** Jaipur recording shows the digital table rather than a presenter. Around **1:30–1:35**, matching gold cards leave the hand in a sale while the gold-token supply changes.[7] Duration and embed permission were checked in watch-page metadata; sampled downloaded gameplay frames were inspected, not continuous playback.

## Example-game evidence

Jaipur's publisher describes bonuses for selling three, four, or five matching goods.[2] Ticket to Ride's rules require a card set matching a route's color and length.[8] Rummikub's rules make groups and runs central to clearing the rack.[6] Store references are linked below.[3][4][5]

The Google Play listing was read live. Apple App Store and Steam availability were checked through indexed official listings because live access failed; current checkout was not verified. BoardGameGeek's definition was also read through its indexed page.

## References

[1] [BoardGameGeek: set-collection definition](https://boardgamegeek.com/boardgamemechanic/2004/set-collection)

[2] [Asmodee: Jaipur gameplay and digital adaptation](https://account.asmodee.net/en/game/JAIPUR)

[3] [Jaipur on the US Apple App Store](https://apps.apple.com/us/app/jaipur-the-board-game/id1193262249)

[4] [Ticket to Ride on Steam](https://store.steampowered.com/app/2477010/Ticket_to_Ride)

[5] [Rummikub on Google Play](https://play.google.com/store/apps/details?hl=en_US&id=com.rummikubfree)

[6] [Rummikub: official Classic rules](https://rummikub.com/wp-content/uploads/2025/06/4600-0236-0013-EN-_rummikub-Classic.pdf)

[7] [game4you: Jaipur Android gameplay](https://www.youtube.com/watch?v=AW9LSeUF8es)

[8] [Days of Wonder: Ticket to Ride rules](https://cdn.svc.asmodee.net/production-daysofwonder/uploads/2024/07/7201-T2R-Rules-EN-20240423_LOWRES.pdf)
