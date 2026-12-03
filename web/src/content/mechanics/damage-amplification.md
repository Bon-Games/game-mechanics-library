---
{
  "id": "damage-amplification",
  "title": "Damage Amplification",
  "summary": "A buff or debuff increases the damage of qualifying hits by boosting an attacker's output or a target's damage taken.",
  "categoryId": "abilities-status-effects",
  "subcategoryId": "abilities-status-effects-buffs-debuffs",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": ["Damage boost", "Damage amp"],
  "examples": [
    "Overwatch (Steam; core to Mercy and Zenyatta's support kits)",
    "Dota 2 (Steam; core to Shadow Demon's innate Menace)",
    "Borderlands 2 (Steam; slag combat setup, emphasized in Ultimate Vault Hunter Mode)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Borderlands 2: Rock, Paper, Genocide: Slag Weapons! (0:49 gameplay)",
      "creator": "Brian Lamb",
      "url": "https://www.youtube.com/watch?v=XDeL3SoeMiE"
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

Damage amplification makes qualifying hits deal more damage while a buff or debuff applies. It can increase an ally's outgoing damage, as with Mercy's staff, or an enemy's incoming damage, as with Zenyatta's Discord Orb and Shadow Demon's Menace.[1][2][3] Here, the term covers both directions; a particular game's rules may distinguish them. It changes damage per hit, not merely attack speed.

## Where it is used

Common applications include support kits in team-based hero shooters and MOBAs, and damage-setup loops in looter-shooters/action RPGs.[6][7][8] It can be core to a selected character or combat system without being required of every player: Menace builds vulnerability through attacks, while Borderlands 2's Ultimate Vault Hunter Mode explicitly strengthens slag and speeds weapon swapping to support its use.[3][5]

## Example

In a hypothetical fight, a support applies a five-second, +25% damage-taken debuff. With other modifiers held constant, an ally's normally 100-damage hit deals 125 during that window, then returns to 100 afterward. The decision is whether to spend a strong attack now or save it for a later opening; these numbers illustrate the rule, not a particular game's balance.

## Why developers use it

Design and implementation considerations (editorial synthesis):

- **Design:** Give support players offensive influence and reward coordinated target selection and burst timing. Avoid making one amplifier mandatory for viable damage.
- **Development:** Specify eligible damage types, application/expiry timing, stacking order, and interactions with mitigation and critical hits. Test overlapping modifiers and communicate when they stop applying.
- **Production:** Reuse attacks and encounters through different buff/debuff combinations, but budget for readable effects, tutorials, balance passes, and interaction QA rather than assuming the mechanic is cheap.

## What the player sees and feels

In the reference gameplay, a target is coated purple, the player switches away from the slag weapon, and a follow-up shot completes the objective. The in-game tutorial explains that slag increases non-slag damage.[9] Clear status effects and stronger hit feedback should make the setup feel effective; an unclear bonus can instead feel like inconsistent damage. Those feelings are design goals, not guaranteed reactions.

## Video reference

The **49-second gameplay clip**, especially **0:19–0:28**, shows the slag application and follow-up attack.[9] Duration and embedding were verified from watch-page metadata; sampled gameplay frames were inspected, not continuous playback. All three Steam listings were checked live. Gearbox's historical UVHM rules were checked through indexed official text because the original article now redirects.[5]

## References

[1] [Blizzard — Mercy's Caduceus Staff](https://overwatch.blizzard.com/en-us/heroes/mercy)

[2] [Blizzard — Zenyatta's Orb of Discord](https://overwatch.blizzard.com/en-us/heroes/zenyatta)

[3] [Valve — Shadow Demon, Menace ability (live official hero data)](https://www.dota2.com/hero/shadowdemon)

[5] [Gearbox — Ultimate Vault Hunter Mode details (indexed historical rules)](https://www.gearboxsoftware.com/2013/03/bl2-ultimate-vault-hunter-mode-details)

[6] [Steam — Overwatch](https://store.steampowered.com/app/2357570/Overwatch)

[7] [Steam — Dota 2](https://store.steampowered.com/app/570/Dota_2)

[8] [Steam — Borderlands 2](https://store.steampowered.com/app/49520/Borderlands_2)

[9] [Brian Lamb — Slag Weapons gameplay](https://www.youtube.com/watch?v=XDeL3SoeMiE)
