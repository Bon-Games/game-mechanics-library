---
{
  "id": "ability-copy",
  "title": "Ability Copy",
  "summary": "Gain a usable version of another character's ability by meeting a copy condition, then wield it as your own.",
  "categoryId": "abilities-status-effects",
  "subcategoryId": "abilities-status-effects-ability-mechanics",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Copy Kitty (Steam; core to Boki's combat and weapon combinations)",
    "Mega Man 11 (Steam; core to boss-weapon progression)",
    "Dota 2 (Steam; core to Rubick's hero identity, not every hero)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Copy Kitty Trailer — copying enemy powers and combining weapons (1:34)",
      "creator": "KOMODO Games",
      "url": "https://www.youtube.com/watch?v=A9bi36A8EVg"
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

Ability copy grants a character a usable version of another character's power after a condition such as defeating its owner or targeting a recent cast. The copied action becomes part of the recipient's available moves, temporarily or as a retained unlock; it need not remove the original owner's power. This is more than reflecting one projectile or merely sharing a similar moveset.[1][2][3]

## Where it is used

Action platformers use it to build changing weapon sets: Boki copies and combines enemy powers, while Mega Man gains weapons from Robot Masters.[1][2] MOBAs can make it a specialist identity: Rubick copies an enemy hero's last spell for a limited time, rather than making copying universal to every hero.[3] All three examples have live Steam listings.[1][2][4]

## Example

In a hypothetical encounter, a sentry fires a freezing bolt. The player meets the copy condition, gains that bolt in an ability slot, and uses it to freeze a second guard. A one-slot limit makes replacing it with the next enemy's power a deliberate choice.

## Why developers use it

These are design considerations, not guaranteed outcomes:

- **Design:** Turn enemy observation into a choice of tools; copying can support counterplay, experimentation, or boss-driven progression.
- **Development:** Define eligible powers, copy triggers, replacement and expiry rules, resource costs, and ownership. Test copied actions against targeting, animation, and multiplayer rules.
- **Production:** Existing enemy powers can inform player tools, but every copyable move adds player-facing feedback, balancing, and QA work. Combining powers expands that testing scope.

## What the player sees and feels

A clear acquisition effect and updated ability slot show what was gained; the next attack demonstrates its behavior. The intended payoff is discovery and mastery—turning an opponent's strength into a personal tool. Unclear eligibility or surprise replacement can instead feel arbitrary; readable feedback matters as much as the copied effect.

## Video reference

The 1:34 publisher trailer uses gameplay to show copying enemy powers around 0:18–0:23, then combining and firing them. Duration and embedding permission were checked in YouTube metadata; sampled gameplay frames were inspected, not continuous playback.[5]

## References

[1] [Copy Kitty — Steam description and purchase listing](https://store.steampowered.com/app/349250/Copy_Kitty)

[2] [Mega Man 11 — Steam description and purchase listing](https://store.steampowered.com/app/742300/Mega_Man_11)

[3] [Rubick — Valve hero page and live Spell Steal rules](https://www.dota2.com/hero/rubick)

[4] [Dota 2 — Steam free-to-play listing](https://store.steampowered.com/app/570/Dota_2)

[5] [Copy Kitty Trailer — KOMODO Games](https://www.youtube.com/watch?v=A9bi36A8EVg)
