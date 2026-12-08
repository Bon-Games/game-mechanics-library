---
{
  "id": "season-pass",
  "title": "Season Pass",
  "summary": "A seasonal reward track that converts play or completed tasks into progression, with additional rewards often gated by a paid pass.",
  "categoryId": "objectives-rewards-meta",
  "subcategoryId": "objectives-rewards-meta-meta-progression-liveops",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "MARVEL SNAP (Google Play; recurring card-acquisition and seasonal progression system)",
    "Clash of Clans (Google Play; Silver/Gold Pass seasonal village-progression system)"
  ],
  "relatedIds": ["battle-pass-progression", "seasons"],
  "videos": [
    {
      "title": "Clash of Clans: Getting Started With Season Challenges! (1:12; historical gameplay/UI demonstration)",
      "creator": "Clash of Clans",
      "url": "https://www.youtube.com/watch?v=7YA1jzk_RPI"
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

Here, a **season pass** means an in-game seasonal progression system: play or tasks earn points/XP, thresholds unlock rewards, and a paid entitlement can open additional rewards or perks. Buying access does not necessarily complete the track; earning requirements and season-end rules remain game-specific.[1][2][3] It overlaps with battle-pass progression. Separately, storefronts also call a prepaid bundle of downloadable content a “season pass”; that purchase alone is not this progression mechanic.[6]

## Where it is used

Live-service collectible-card and build-and-battle strategy games use it as a recurring meta-progression layer, rather than a rule for winning individual battles.[2][12] SNAP ties seasonal cards to its pass; Clash ties tasks to Silver/Gold rewards and village perks.[2][3][12] Both examples are available on Google Play.[5][11]

## Example

Suppose a task awards 20 points and the next reward requires 100. Completing it at 80 points unlocks the reward. A free-track reward is claimable; a premium reward also needs the paid entitlement. At season end, the game applies its stated expiry or collection rules rather than assuming every pass behaves alike.

## Why developers use it

These are design and production considerations, not guaranteed outcomes:

- **Design:** Give ordinary play a visible medium-term goal and offer optional paid progression rewards. Pace tasks so returning players can catch up rather than feeling obliged to log in daily.
- **Development:** Track season IDs, task progress, reward claims, and purchase entitlements separately; test late purchases, duplicate claims, full inventories, and season rollover.
- **Production:** Reuse a track-and-task framework across themed seasons, but budget recurring reward creation, economy balancing, localization, and deadline QA. Selling gameplay benefits also creates balance and fairness obligations.

## What the player sees and feels

A task list, progress meter, reward thresholds, free/premium labels, and season timer make the next payoff visible.[2][3] The intended feeling is steady progress and anticipation; deadlines or locked rewards can instead create pressure or frustration. Make required effort, paid access, and end-of-season handling clear.

## Video reference

The 1:12 official clip shows battle actions feeding challenge progress, points being awarded, and reward-track collection around **0:18–0:31**.[8] It demonstrates the mechanic through in-game footage/UI rather than an on-camera presenter. Sampled frames were inspected, not continuous playback. This is the older challenge interface; Clash's task system was redesigned in 2026.[7]

## References

[1] [MARVEL SNAP: earning Season Pass XP](https://marvelsnap.helpshift.com/hc/en/3-marvel-snap/faq/60-how-do-i-progress-the-season-pass)
[2] [Supercell: Season Tasks and reward collection](https://sc-clashofclans.zendesk.com/hc/en-us/articles/49529097715611-Season-Tasks)
[3] [Supercell: Gold Pass entitlements and season-end rules](https://sc-clashofclans.zendesk.com/hc/en-us/articles/49529123544091-Gold-Pass)
[5] [Clash of Clans on Google Play](https://play.google.com/store/apps/details?gl=US&hl=en_US&id=com.supercell.clashofclans)
[6] [PlayStation: the separate DLC-bundle meaning](https://www.playstation.com/en-us/support/store/playstation-season-pass-support)
[7] [Supercell: 2026 Gold Pass redesign](https://supercell.com/en/games/clashofclans/blog/news/big-changes-are-coming-to-gold-pass)
[8] [Clash of Clans: Season Challenges demonstration](https://www.youtube.com/watch?v=7YA1jzk_RPI)
[11] [MARVEL SNAP on Google Play](https://play.google.com/store/apps/details?hl=en_US&id=com.nvsgames.snap)
[12] [MARVEL SNAP: seasonal card acquisition](https://marvelsnap.helpshift.com/hc/en/3-marvel-snap/faq/551-seasonal-card-acquisition-guide)
