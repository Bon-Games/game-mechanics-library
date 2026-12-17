---
{
  "id": "cipher-solving",
  "title": "Cipher Solving",
  "summary": "Recover a message by deducing and applying the rule or key that disguises its letters, symbols, or ordering.",
  "categoryId": "puzzle-problem-solving",
  "subcategoryId": "puzzle-problem-solving-logic-deduction",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Cypher (Steam; cryptography puzzles are the central challenge)",
    "Ink Cipher (Steam; number-to-letter cipher crosswords)",
    "Poems & Codes (Steam; substitution ciphers reveal poetry)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Poems & Codes Official Trailer — substitution gameplay (0:46)",
      "creator": "Hero Game Co",
      "url": "https://www.youtube.com/watch?v=irO6dgdUi_4"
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

Cipher solving asks the player to recover readable information from a message transformed by a consistent rule. Ciphers can replace characters, rearrange them, or combine both; the puzzle is deducing and applying the missing rule, key, or letter mapping, not merely collecting an already-written password.[6] In substitution puzzles, the player tests letter assignments against the rest of the message and revises guesses that do not fit.[18]

## Where it is used
Word and logic puzzles use it as the main challenge; educational puzzle games use it to introduce cryptography.[2][13][14] It can also serve as a clue or access gate in a mystery or escape-room design.

## Example
In a hypothetical substitution puzzle, a note reads `XQQX`. A clue suggests `NOON`: assigning X to N and Q to O explains every repeated symbol. The recovered word becomes a terminal password. A guess that assigns the same symbol different letters would violate this puzzle's rule.

## Why developers use it
These are design considerations, not guaranteed benefits:
- **Design:** Make observation and deduction drive progress; teach a rule before combining it with harder clues, and offer hints to prevent a single missed insight blocking the game.
- **Development:** Keep mappings consistent, allow guesses to be revised, and distinguish tentative entries from confirmed solutions. Validate answers without making capitalization an accidental obstacle.
- **Production:** A reusable cipher interface can support many authored messages, but each needs solvability checks. Localization may require rebuilding word patterns and clues rather than translating the answer alone.

## What the player sees and feels
The player sees disguised text or numbered cells become readable as assignments fit.[13][18] The intended payoff is an “I cracked it” moment; ambiguous clues can instead feel like arbitrary guessing. Legible text, undo, and graduated hints help preserve the deduction.

## Gameplay reference and example games
The 46-second **Poems & Codes** trailer shows repeated letter selections filling a partially decoded poem around **0:03–0:08**. It is an edited gameplay trailer, not a presenter explanation; sampled frames were inspected rather than continuous playback.[16]

The listed games center on deciphering: cryptography challenges, number-to-letter crosswords, and substitution-encrypted poetry respectively.[2][13][14] Steam listings were verified through indexed official results on **2026-12-18** because live Steam access failed; current checkout availability was not confirmed.[2][7][15]

## References
[2] [Cypher — Steam description and listing](https://store.steampowered.com/app/746710/Cypher)
[6] [NIST glossary — cipher](https://csrc.nist.gov/glossary/term/cipher)
[7] [Ink Cipher — Steam listing](https://store.steampowered.com/app/870670/Ink_Cipher)
[13] [Chequered Ink — Ink Cipher rules](https://ci.itch.io/ink-cipher)
[14] [Hero Game Co — Poems & Codes](https://herogameco.itch.io/poemsandcodes)
[15] [Poems & Codes — Steam listing](https://store.steampowered.com/app/2295070/Poems__Codes)
[16] [Hero Game Co — official gameplay trailer](https://www.youtube.com/watch?v=irO6dgdUi_4)
[18] [Cryptogram — substitution rules and revising guesses](https://cryptogram.zone/faq)
