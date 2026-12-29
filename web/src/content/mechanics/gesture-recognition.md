---
{
  "id": "gesture-recognition",
  "title": "Gesture Recognition",
  "summary": "Interpret a touch stroke, drawn pattern, hand pose, or body movement as a game command when it matches a recognized gesture.",
  "categoryId": "interface-feedback-player-control",
  "subcategoryId": "interface-feedback-player-control-input-interaction",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "RUMBLE (Steam; core to motion-based earth combat)",
    "The Wizards - Dark Times: Brotherhood (Steam; core to gesture-based spellcasting)",
    "Kevin's Path to Wizdom (Steam; core to drawn-pattern spellcasting)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "RUMBLE - VR Earthbending Fighting Game [RELEASE TRAILER] (0:30)",
      "creator": "Buckethead Entertainment",
      "url": "https://www.youtube.com/watch?v=TX43cZTm7YM"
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

Gesture recognition interprets input as a known pattern and invokes its assigned action. In games, the pattern might be a swipe, a symbol drawn through points, or a sequence of tracked hand movements. The recognition step distinguishes it from merely moving an object wherever a controller moves; it need not use a camera or machine learning. [1][4][5]

## Where it is used

Common applications include VR fighting and fantasy action-adventure, where gestures select attacks or spells, and tactical dungeon crawlers built around drawing spell patterns. Touch interfaces also recognize swipes, pinches, and rotations for controls. [1][2][3][4]

## Example

A wizard traces a learned spell pattern through a 3×3 grid. Recognizing that pattern selects the spell, which can strike an enemy or break a door; choosing and drawing a different pattern produces a different command. This is a combat input system, not freehand decoration. [4]

## Why developers use it

- **Design:** Make performing an action part of the challenge and fantasy, rather than selecting every ability from a menu. Keep gestures distinct enough to learn and recall.
- **Development:** Tune recognition tolerance and feedback; handle incomplete input, accidental matches, and competing gestures. Test different movement speeds, body ranges, and device tracking quality.
- **Production:** Budget for tutorials, accessibility alternatives, and hardware/user testing. A larger gesture vocabulary adds recognition and onboarding work, not just more abilities.

## What the player sees and feels

A traced path, tracked hands, or a gesture prompt leads into a visible spell or attack. Reliable recognition can make the player feel physically skilled and in control; unexplained misses can instead feel like the game ignored a correct intention. These are design considerations, not guaranteed reactions.

## Video reference

The official 30-second RUMBLE release trailer illustrates hand-motion rock creation and attacks around **0:10–0:14**. It is edited gameplay, not a presenter explanation; sampled frames were inspected rather than continuous playback. [5]

Store examples were checked through indexed official Steam listings; live store access was unavailable, so checkout availability was not verified. [2][3][4]

## References

[1] [Apple: Handling UIKit gestures](https://developer.apple.com/documentation/uikit/handling-uikit-gestures)
[2] [RUMBLE on Steam](https://store.steampowered.com/app/890550/RUMBLE/)
[3] [The Wizards - Dark Times: Brotherhood on Steam](https://store.steampowered.com/app/1103860/The_Wizards__Dark_Times)
[4] [Kevin's Path to Wizdom on Steam](https://store.steampowered.com/app/1275600)
[5] [Buckethead Entertainment: RUMBLE release trailer](https://www.youtube.com/watch?v=TX43cZTm7YM)
