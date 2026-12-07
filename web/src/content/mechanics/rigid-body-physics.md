---
{
  "id": "rigid-body-physics",
  "title": "Rigid Body Physics",
  "summary": "Simulate solid objects that retain their shape while forces and collisions change their movement and rotation.",
  "categoryId": "physics-simulation",
  "subcategoryId": "physics-simulation-rigid-body-forces",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Crayon Physics Deluxe (Steam; drawing-based physics puzzles)",
    "Besiege (Steam; building and testing siege machines)",
    "Human Fall Flat (Steam; manipulating objects to solve traversal puzzles)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Crayon Physics Deluxe trailer 2 — gameplay demonstration (2:17)",
      "creator": "kloonigames",
      "url": "https://www.youtube.com/watch?v=avkacGQKWec"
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

Rigid body physics models objects as non-deforming shapes: they can move and rotate, but do not bend or squash.[1] For dynamically simulated objects, forces, gravity, torque and collision responses determine motion rather than a hand-authored trajectory.[2][3] As gameplay, it lets players solve problems by pushing, stacking, dropping or launching objects. A jointed machine can articulate while each connected body stays rigid.[1]

## Where it is used

Physics puzzle games, construction sandboxes and physics platformers make these interactions central to solving challenges.[4][5][6] In other genres, simulated props may instead provide incidental scenery rather than a core mechanic.

## Example

A ball cannot reach a distant target. Drop a box just to its left: the box falls, tips against the ball and sends it rolling. Changing the box's placement changes the collision and resulting motion.

## Why developers use it

These are design and production considerations, not guaranteed outcomes:

- **Design:** Give players reusable physical rules to experiment with, allowing several solutions instead of one scripted sequence.
- **Development:** Tune mass, collision shapes, friction and bounce; test stable stacks and fast impacts. Fixed simulation steps and appropriate collision detection help avoid unstable or missed interactions.[1][2]
- **Production:** Recombine a small prop set into many challenges, but budget for performance testing, unintended shortcuts and recovery when objects get stuck or leave the level.

## What the player sees and feels

Objects fall, slide, tumble and transfer motion on contact without visibly changing shape. Clear impacts and readable movement should convey weight and cause-and-effect, encouraging experimentation and satisfaction when an improvised solution works; erratic collisions can instead feel arbitrary.

## Gameplay reference

The embedded **2:17** developer trailer shows a box being drawn, falling into a ball and sending it toward a star at approximately **0:17–0:27**.[7] Duration and embedding were verified; sampled gameplay frames were inspected, not continuous playback. All three linked Steam listings showed purchase options when checked.

## References

[1] [Box2D: rigid bodies, contacts and joints](https://box2d.org/documentation)

[2] [Box2D: simulation, forces and collision handling](https://box2d.org/documentation/md_simulation.html)

[3] [Unity: introduction to rigid body physics](https://docs.unity.com/en-us/engine/6000.5/manual/physics-section/physics-overview/rigidbody/rigidbodies-overview)

[4] [Crayon Physics Deluxe — Steam](https://store.steampowered.com/app/26900/Crayon_Physics_Deluxe/?l=english)

[5] [Besiege — Steam](https://store.steampowered.com/app/346010/Besiege/?l=english)

[6] [Human Fall Flat — Steam](https://store.steampowered.com/app/477160/Human_Fall_Flat/?l=english)

[7] [kloonigames: Crayon Physics Deluxe trailer 2](https://www.youtube.com/watch?v=avkacGQKWec)
