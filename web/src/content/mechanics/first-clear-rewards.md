---
{
  "id": "first-clear-rewards",
  "title": "First-Clear Rewards",
  "summary": "A bonus granted only for the first qualifying completion of a stage or challenge within a defined progression scope.",
  "categoryId": "objectives-rewards-meta",
  "subcategoryId": "objectives-rewards-meta-rewards",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Kingshot (App Store; Mystic Trial stage progression)",
    "CookieRun: Kingdom (App Store; Decadent Choco Cake Tower Challenge Mode progression)",
    "Honkai: Star Rail (App Store; Simulated Universe: Gold and Gears difficulty progression)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Tower of Sweet Chaos Tray 207, 208, 209 (Area 5) - Cookie Run: Kingdom (2:48; historical gameplay)",
      "creator": "Jonooit",
      "url": "https://www.youtube.com/watch?v=Eexoej_0QkU"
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

First-clear rewards are bonuses earned on the first qualifying completion of a stage or difficulty, separate from repeat-clear loot. Eligibility is tracked within a defined scope: a permanent stage reward cannot be earned twice, while a seasonal first-clear reward can reset when a new season begins. [1][2][3]

## Where it is used

Stage-based RPGs and strategy games use it in campaign progression, tower challenges and difficulty ladders. The listed games demonstrate progression systems, not a rule required in every battle; all three have App Store listings. [1][2][3][4][5][6]

## Example

Suppose a tower floor awards 100 gems on the first clear plus ordinary coins. Replaying gives coins but not another 100 gems; reaching a new floor offers a separate first-clear bonus.

## Why developers use it

- **Design:** Encourage trying new challenges rather than endlessly farming the easiest stage, and mark meaningful progress.
- **Development:** Persist completion and claim states separately; make reward delivery safe against retries, disconnects and duplicate claims.
- **Production:** Budget finite bonus payouts across the content ladder; test difficulty variants, season resets and unclaimed rewards when updating it.

## What the player sees and feels

A preview identifies the first-win bonus; victory presents the payout and its completed state. This can create anticipation and a sense of achievement, but unclear reset rules can make a replay feel unrewarding. These are design considerations, not guaranteed player reactions.

## Gameplay reference

The 2:48 clip below shows the historical Tower of Sweet Chaos interface: compare the “First Win” reward preview at 0:00 with the victory payout around 1:16–1:18. Sampled gameplay frames were inspected, not continuous playback; the clip does not test replay eligibility. Current Challenge Mode's seasonal reset is documented separately. [2][7]

## References

[1] [Century Games: Mystic Trial first-clear rule](https://centurygames.helpshift.com/hc/en/140-kingshot/faq/8642-can-i-claim-first-clear-rewards-multiple-times/?p=all.4)
[2] [Devsisters: Challenge Mode rewards and seasonal reset](https://hub.cookierun-kingdom.com/news-hub/updates-hub/december-16-update-notice)
[3] [HoYoverse: Gold and Gears first-time clearance rules](https://www.hoyolab.com/article/23850968)
[4] [Kingshot — App Store](https://apps.apple.com/us/app/kingshot/id6739554056)
[5] [CookieRun: Kingdom — App Store](https://apps.apple.com/us/app/cookierun-kingdom/id1509450845)
[6] [Honkai: Star Rail — App Store](https://apps.apple.com/us/app/honkai-star-rail/id1599719154)
[7] [Jonooit: historical tower gameplay and first-win payout](https://www.youtube.com/watch?v=Eexoej_0QkU)
