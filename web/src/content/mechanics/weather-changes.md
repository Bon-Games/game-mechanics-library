---
{
  "id": "weather-changes",
  "title": "Weather Changes",
  "summary": "Changing weather alters playable conditions, prompting players to adapt their movement, timing, or resource plans.",
  "categoryId": "exploration-world-interaction",
  "subcategoryId": "exploration-world-interaction-world-dynamics",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Timberborn (Steam; drought preparation is central to colony survival)",
    "Against the Storm (Steam; recurring seasons structure settlement management)",
    "Forza Horizon 5 — Standard Edition (Steam; regional weather is part of the open-world driving system, not every race)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Forza Horizon 5 - Driving Into A Sandstorm (0:50)",
      "creator": "CorreaCars",
      "url": "https://www.youtube.com/watch?v=dj9oJSDmuN0"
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

Weather changes are transitions between environmental conditions that alter how the player acts: for example, a drought changes water availability, a storm changes settlement pressures, or dust obscures the driving route. Transitions may occur over time or between regions; the underlying schedule can be predictable or variable. Cosmetic rain alone is not this gameplay mechanic.[1][2][3]

## Where it is used

Common applications include survival and colony builders, management strategy games, and racing or open-world exploration. The examples below span droughts requiring food and water preparation, recurring storms that lower villagers' Resolve, and localized driving weather that can be approached from outside the storm.[1][2][3]

## Example

In a hypothetical colony builder, a drought warning gives the player time to store drinking water and fill a reservoir. When river inflow stops, the reservoir preserves irrigation while stored water sustains residents. Spending everything on expansion instead leaves the colony exposed: the same map now demands a different resource plan.

## Why developers use it

These are design and production considerations, not guaranteed benefits:

- **Design:** Vary familiar spaces and create preparation-versus-risk decisions; warnings give players a chance to respond rather than merely suffer a surprise penalty.
- **Development:** Keep visual transitions consistent with gameplay effects, expose readable forecasts, and test weather interactions with movement, resources, saving, and multiplayer where applicable.
- **Production:** Reuse locations under different conditions, while budgeting for extra effects, audio, accessibility options, and condition-specific QA rather than assuming weather is inexpensive content.

## What the player sees and feels

Forecasts, changing skies, environmental effects, and affected resource or status indicators communicate the change. The intended experience is anticipation, pressure while adapting, and relief or mastery after preparation pays off; poor visibility or unexplained penalties can instead feel unfair.

## Gameplay reference

The 50-second gameplay clip shows a driver approaching and entering a sandstorm: around **0:26–0:37**, clear roadside detail gives way to dense orange dust and reduced forward visibility. Sampled gameplay frames were inspected, not continuous playback; this demonstrates visibility changes, not tyre-grip or wind-force calculations.[6]

## Store and research notes

The three examples have indexed Steam purchase listings; direct store access was unavailable, so live checkout availability was not verified.[2][4][5] The settlement-season rules were checked through indexed text from the publisher-hosted official wiki.[3]

## References

[1] [Forza: regional weather and growing storms](https://forza.net/news/forza-horizon-5-road-to-mexico-june-update)
[2] [Timberborn: Steam listing and drought-survival description](https://store.steampowered.com/app/1062090/Timberborn)
[3] [Against the Storm official wiki: tutorial seasons and Resolve](https://wiki.hoodedhorse.com/Against_the_Storm/Tutorial_Walkthrough)
[4] [Against the Storm: Steam listing](https://store.steampowered.com/app/1336490/Against_the_Storm)
[5] [Forza Horizon 5: Steam editions](https://store.steampowered.com/app/1551360/Forza_Horizon_5)
[6] [CorreaCars: driving into a sandstorm](https://www.youtube.com/watch?v=dj9oJSDmuN0)
