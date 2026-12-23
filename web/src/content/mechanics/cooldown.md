---
{
  "id": "cooldown",
  "title": "Cooldown",
  "summary": "A timed lockout that prevents an ability or action from being used again until its recovery period expires.",
  "categoryId": "abilities-status-effects",
  "subcategoryId": "abilities-status-effects-ability-activation",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Dota 2 (Steam; core to hero spell availability)",
    "Overwatch (Steam; core to hero ability availability)",
    "Ravenswatch (Steam; core to hero combat abilities)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Tracer Recall cooldown expires, then restarts after use (0:21; historical gameplay)",
      "creator": "jquikshot",
      "url": "https://www.youtube.com/watch?v=pI_otxqmMkw"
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

A **cooldown** temporarily prevents an ability or action from being activated again. Once its timer expires, that restriction is removed, although other requirements, such as sufficient mana, still apply. The timer commonly follows activation; designers can instead start it when an effect ends. Several actions can share a cooldown. It is a reuse restriction, not the casting time before an effect happens or the duration of that effect. [1]

## Where it is used

Common in MOBAs, hero shooters, MMORPGs, and action RPGs, where players rotate abilities rather than repeatedly use one powerful option. Examples include Lina's spells, Tracer's Recall, and Ravenswatch's hero powers and ultimates. Their cooldowns are central to combat availability, not necessarily to every basic attack. [2][3][4] Official Steam listings were checked for all three games. [5][6][7]

## Example

A hypothetical shield has an eight-second cooldown starting on activation. Using it to survive one attack leaves it unavailable for the next eight seconds; the player must dodge or reposition instead. At expiry, the shield becomes usable again if its other conditions are met.

## Why developers use it

These are design considerations, not guaranteed outcomes:

- **Design:** Limit repeated powerful actions, create punishable windows, and make spending an escape now compete with saving it for danger. Blizzard explicitly links a shorter Recall cooldown to more frequent disengagement. [3]
- **Development:** Define when the timer begins, shared lockouts, resets, and modifiers; keep activation checks and UI feedback consistent. Epic's ability-system example separates cooldown restrictions from resource costs. [1]
- **Production:** Tune encounter pacing through reusable ability data, but budget QA for overlapping effects and upgrades; shorter timers can also increase animation and effects density.

## What the player sees and feels

A dimmed ability icon, countdown, or refill communicates temporary unavailability; a ready-state change signals its return. This can create anticipation, vulnerability while an escape recovers, and relief when it becomes available. Unclear feedback can instead make a rejected input feel broken.

**Video reference:** At approximately **0:04–0:13**, Recall's countdown reaches readiness, Tracer rewinds, and a new countdown follows. The 21-second clip is gameplay, not a presenter explanation. Sampled frames were inspected; its historical interface and balance values are not current tuning guidance. [8]

## References

[1] [Epic Games: skill abilities, cooldowns, and costs](https://dev.epicgames.com/documentation/unreal-engine/skill-abilities-in-arpg?application_version=4.27)
[2] [Valve: Lina's abilities and cooldown data](https://www.dota2.com/hero/lina)
[3] [Blizzard: August 2026 balance notes, including Recall](https://overwatch.blizzard.com/en-us/news/patch-notes/live/2026/8/)
[4] [Passtech Games: Ravenswatch ability and cooldown adjustments](https://steamcommunity.com/games/2071280/announcements/detail/511833014974546236)
[5] [Dota 2 on Steam](https://store.steampowered.com/app/570/Dota_2/)
[6] [Overwatch on Steam](https://store.steampowered.com/app/2357570/Overwatch/)
[7] [Ravenswatch on Steam](https://store.steampowered.com/app/2071280/Ravenswatch/)
[8] [jquikshot: Tracer Recall gameplay highlight](https://www.youtube.com/watch?v=pI_otxqmMkw)
