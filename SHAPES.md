# Eco shapes: planner vs. game (snapshot 2026-12-13)

Source: Eco Global Survival Wiki (ecogame.carbonitex.dev, unofficial, "Updated for Eco 14.3"), per-item "Strength by shape" tables.
It lists shape **names only**. No geometry, no per-shape item cost. Notes on that site are partly AI-generated.

## Mapping of planner shapes to game shapes

| Planner shape        | Closest Eco 14.3 shape(s)                               | Confidence |
|----------------------|---------------------------------------------------------|------------|
| Cube                 | Cube, Roof Cube                                         | high       |
| Slab (bottom/top)    | Floor, Thin Floor Bottom, Thin Floor Top, Flat Roof     | medium: real floors are probably thinner than a half block |
| Stair                | Stairs, Float Stairs (+Corner/Turn)                     | medium     |
| Ramp                 | Roof, Roof Side, Basic Slope Side, Ramp A-D (Brick)     | medium     |
| Corner ramp (outer)  | Roof Corner, Basic Slope Corner, Basic Slope Point      | low-medium |
| Corner ramp (inner)  | Roof Turn, Under Inner Peak, Basic Slope Turn           | low        |
| Pillar               | Column (Thin Column on high-tier materials)             | high (name) |
| Thin wall            | Wall, Thin Wall Straight, Full Wall (full-block wall)   | medium     |
| Window               | Window (frame; the glass pane is left out so the opening shows) | high, taken from the game files |

## Real shapes the planner does not have
Window Grilles, Double Window, Window Wall, Ladder, Fence, Roof Peak / Peak Set, Under Slope (Corner/Side/Turn),
Brace (Corner/Turn/Side), Half Slope A/B, Chimney, Aqueduct, Road Barrier, Docks pieces (Hewn Log only), Wall pieces (Adobe).

## Shape availability depends on the material
- Hewn Log (all 3 kinds): Cube, Floor, Roof set, Stairs/Wall/Ladder/Window Grilles, Column, Docks set. No Fence.
- Window is in the planner for every material that has one: Lumber (3 kinds), Adobe, Brick, Reinforced Concrete, Glass, Corrugated Steel use the plain Window form; Hewn Log (3 kinds) and Mortared Stone (4 kinds) use their Window Grilles form (their in-game window). Checked against the game files (Eco_Data blockset assets), not just the wiki.
- Lumber (all 3 kinds): Cube, Floor, Roof set, Stairs/Wall/Window/Grilles/Ladder, Fence, Column.
- Mortared Stone/Granite: Cube, Floor, Roof set, Stairs/Wall/Window Grilles, Column. No Fence.
- Adobe: wall/roof/stairs/fence *piece* variants, Under Slope Side, Floor, Window.
- Brick: adds Under Slope, Brace set, Ramp A-D, Basic Slope, Thin Floor, Aqueduct.
- Glass: only Cube, Flat Roof, Thin Floor, Thin Wall, Window, EdgeWall (no stairs/roofs/columns).
- Framed Glass, Reinforced Concrete, Corrugated Steel: nearly full set incl. Under Slope, Basic Slope, Fence, Column.

## Cost per shape
Not listed anywhere I found. One data point: the game's structural-integrity page says a collapsed shaped block "comes back as its
material's block", which fits 1 item per placed shape but does not prove it. Planner keeps `shapeCost` = 1.

## Other findings
- Current game version is **Eco 14.3**, not 0.12/0.13.
- Newer materials not in the planner: Ashlar (Basalt/Gneiss/Granite/Limestone/Sandstone/Shale), Composite Lumber (per tree), Flat Steel, Framed Glass, Stone Road.
- 14.x added structural integrity: every block/shape has horizontal support, supported weight and structural weight.
