---
{
  "id": "heat-transfer",
  "title": "Heat Transfer",
  "summary": "Heat moves between simulated materials or environments, changing their temperatures and making thermal contact, insulation, and cooling part of play.",
  "categoryId": "physics-simulation",
  "subcategoryId": "physics-simulation-material-world-simulation",
  "status": "published",
  "maturity": "reviewed",
  "language": "en",
  "tags": [],
  "genres": [],
  "aliases": [],
  "examples": [
    "Oxygen Not Included (Steam; core colony-temperature management)",
    "Stationeers (Steam; core atmospheric and thermal engineering)",
    "The Powder Toy (Steam; core particle-simulation system)"
  ],
  "relatedIds": [],
  "videos": [
    {
      "title": "Oxygen Not Included counter flow heat exchanger compare (1:17 gameplay experiment)",
      "creator": "Js Yoon",
      "url": "https://www.youtube.com/watch?v=iYg7WttRXiE"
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

Heat transfer makes temperature an interaction between simulated things, not just an isolated meter: thermal energy moves from hotter material toward colder material through an allowed exchange path. Material conductivity can change that interaction; in The Powder Toy, nearby particles exchange heat according to their materials, and temperature can change their behavior or transform them.[12] The gameplay question is where to let heat flow and where to restrict it, rather than merely whether something is hot.

## Where it is used
Colony-survival and base-building simulations use thermal management alongside life support; engineering sandboxes make it part of constructing working systems.[1][2] Particle-physics sandboxes expose it directly through interactions between substances.[3] Heat is a central system in these examples, though not every activity requires it.

## Example
In a hypothetical colony, hot coolant passes through a conductive pipe beside a colder reservoir. The coolant cools while the reservoir warms. Insulating the pipe protects nearby rooms but reduces useful exchange; a reservoir that has warmed up is no longer an equally effective heat sink.

## Why developers use it
The following are design considerations, not promises of player response or lower production cost:
- **Design:** Turn placement, material choice, and waste heat into connected decisions; cooling one area should make the destination of that heat matter.
- **Development:** Define exchange paths and update rates, distinguish heat sources from transfer, and provide readable temperature feedback. Test extreme temperatures and insulation boundaries.
- **Production:** Reusable material rules can support many player-built solutions, but thermal simulation adds performance, tutorial, balancing, and QA scope; choose only the fidelity the game needs.

## What the player sees and feels
Temperature readouts, heat-map colors, and operating machinery make an invisible process legible. The reference experiment shows a pipe-based thermal setup, a door-state change, and subsequent falling temperature readings around **0:50–1:09**.[22] Intended feelings are concern as heat spreads, curiosity while tracing its route, and satisfaction when a cooling design stabilizes—not arbitrary damage from an unexplained meter.

## Reference notes
The video is 77 seconds; sampled gameplay frames were inspected, not continuous playback.[22] Steam listings were read live.[1][2][3] The Powder Toy temperature rules were available through indexed text because the live wiki denied access.[12]

## References

[1] [Steam — Oxygen Not Included](https://store.steampowered.com/app/457140/Oxygen_Not_Included)

[2] [Steam — Stationeers](https://store.steampowered.com/app/544550/Stationeers)

[3] [Steam — The Powder Toy](https://store.steampowered.com/app/1148350/The_Powder_Toy)

[12] [The Powder Toy wiki — Temperature (indexed rules)](https://powdertoy.co.uk/Wiki/W/Temperature.html)

[22] [Js Yoon — Counter-flow heat-exchanger gameplay](https://www.youtube.com/watch?v=iYg7WttRXiE)
