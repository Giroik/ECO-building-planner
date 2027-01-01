<div align="center">

# 🏗️ Eco Planner


<!-- Add a banner image or demo GIF here -->

`Runs in the browser` · `No install` · `Works offline` · `Free (MIT)`

</div>

---

## Contents

1. [Quick start](#-quick-start)
2. [Advanced setup](#-advanced-setup)
3. [Interface overview](#-interface-overview)
4. [Moving around](#-moving-around)
5. [Building](#-building)
6. [Figures](#-figures)
7. [Selecting and editing](#-selecting-and-editing)
8. [Layers](#-layers)
9. [Shopping lists](#-shopping-lists)
10. [Saving, opening and sharing](#-saving-opening-and-sharing)
11. [Keyboard shortcuts](#-keyboard-shortcuts)
12. [Notes](#-notes)

---

## 🚀 Quick start

**Just want to try it?** The planner is deployed online, nothing to install: **https://giroik.github.io/ECO-building-planner/**

Or run it on your own computer:

1. Go to the [latest release](https://github.com/Giroik/ECO-building-planner/releases/latest) and download **`index.html`** from the **Assets** list at the bottom.
2. Save it anywhere on your computer. It is the whole program, you do not need the zip or any other file.
3. Double-click **`index.html`**.
4. It opens in your browser. Start building.

---

## 🛠️ Advanced setup

For people who want to change the program itself.

**Requirements:** [Node.js](https://nodejs.org) and, optionally, Python.

| Step | Command |
|------|---------|
| Install the tools (once) | `npm install` |
| Rebuild `index.html` after editing | `npm run build` |
| Run from a local server (optional) | `python -m http.server 8000`, then open `http://localhost:8000/index.html` |

**Project layout**

| File | Purpose |
|------|---------|
| `src/planner.js` | App logic: 3D scene, tools, saving |
| `src/index.template.html` | Page layout and styles |
| `src/models.json` | Real Eco block meshes |
| `build.mjs` | Bundles everything into the single `index.html` |
| `SHAPES.md` | How planner shapes map to Eco shapes |

> `index.html` is generated. Edit the files in `src/` and rebuild, never edit `index.html` by hand.

---

## 🧭 Interface overview

<!-- Add a screenshot with labels here -->

| Area | What it holds |
|------|---------------|
| **Top bar** | Build name, build size, New, Save, Open, Export, Share code, panel toggles |
| **Left panel (Tools)** | Tools, selection actions, layer slider, shapes, block palette |
| **Center** | The 3D view, with the **Figures** button (top-left) and **Saves** menu (top-right) |
| **Right panel (Lists)** | Shopping list, raw resources, items to craft |

Hide or show the side panels with the **Tools** and **Lists** buttons, or press `Tab` / `Shift+Tab`.

---

## 🎥 Moving around

<!-- Add a GIF of camera movement here -->

| Action | How |
|--------|-----|
| Orbit | Hold right mouse button and drag |
| Pan | Hold middle mouse button and drag |
| Zoom | Mouse wheel |
| Fly | `W` `A` `S` `D` to move, `Q` / `E` for down / up |
| Re-center | `F` |

---

## 🧱 Building

<!-- Add a GIF of placing and erasing blocks here -->

Pick a **block** from the palette and a **shape** (cube, floors, stairs, slope, roof corners, column, thin wall, window), then use a tool:

| Tool | Key | What it does |
|------|-----|--------------|
| **Place** | `1` | Left-click to place. `Shift` starts a line, `Alt` locks it to one axis |
| **Select** | `2` | See [Selecting and editing](#-selecting-and-editing) |
| **Erase** | `3` | Left-click to remove a block |
| **Pick** | `4` | Click a block to take its material and shape |
| **Box erase** | `5` | Click two corners to clear an area |
| **Paint layer** | `6` | Hold the left button and drag to place many blocks, only on the current layer |
| **Select with box** | `7` | See [Selecting and editing](#-selecting-and-editing) |
| **Ruler** | `8` | Click point A, then point B to see the distance between them |

Shapes that have a direction (stairs, slopes) can be turned with `R` or the **Rotate** button, and `T` cycles to the next shape.
The **Size** menu in the top bar changes the build area (Medium, Large, Huge or Custom).

---

## ⭕ Figures

<!-- Add a GIF of making a sphere or dome here -->

Open the **Figures** button at the top-left of the 3D view for ready-made shapes: **rectangle, circle / ellipse, sphere, dome, cylinder, cone, pyramid**.

- Choose **Filled** or **Outline**.
- Choose the direction: **Floor**, or a **Wall** facing front/back or left/right.
- Click one corner, then the opposite corner of the box the figure should fit in.
- **Stack on top of a build:** tick it to join figures, such as a pyramid roof on walls or a cone on a round tower. Point at the top of a build and click: the figure takes its width and depth and gets a ready height. `Shift` + click to set the height yourself.
- `Esc` cancels.

---

## 🚪 Items

Open the **Items** button next to Figures for things that are not blocks. Right now: **Hewn Door, Lumber Door, Mortared Stone Door, Adobe Door**.

- Pick an item, then click where it goes. A door is 1 wide and 2 high and turns to run along the walls beside it.
- `R` turns it, `Esc` stops placing. Erase (`3`) removes a door, and undo works.
- Doors show up in the shopping list with their crafting recipe.

---

## 🎯 Selecting and editing

<!-- Add a GIF of selecting, moving and rotating here -->

**Two ways to select**

| Tool | How |
|------|-----|
| **Select** (`2`) | Click a block and the whole connected structure is selected |
| **Select with box** (`7`) | Three clicks: first corner, opposite corner, then height |

**What you can do with a selection**

| Action | How |
|--------|-----|
| Copy / Cut / Paste | Buttons, or `Ctrl+C` / `Ctrl+X` / `Ctrl+V` |
| Delete | Button or `Delete` key |
| **Move** | Drag the colored arrows on the box: 🔴 X, 🟢 Y, 🔵 Z |
| **Rotate 90°** | Button or `R`, turns around the vertical axis |
| **Flip ↔ / ↕** | Rolls the selection 90° like a die (left/right, up/down) |
| Deselect | `Esc`, **Deselect** button, or right-click |

Rotate and Flip also work on **copied** blocks: press Paste, rotate the preview, then click to place it.
Every change can be undone with `Ctrl+Z` and redone with `Ctrl+Y`.

---

## 🪜 Layers

<!-- Add a GIF of the layer slider here -->

Use the **layer slider** (or `[` and `]`) to move up and down through your build. Tick **Hide layers above** and **Hide layers below** to look inside.

---

## 📋 Shopping lists

When something is selected, a **Selected blocks** list appears above the shopping list with only the blocks in the selection, and the selection size (X, Y, Z) is shown on its edges.

<!-- Add a screenshot of the right panel here -->

The right panel updates as you build:

- **Shopping list** of blocks
- **Raw resources** needed
- **Intermediate items** to craft

Each list has a **Copy as text** button.

---

## 💾 Saving, opening and sharing

<!-- Add a GIF of saving and the Saves menu here -->

| Feature | What it does |
|---------|--------------|
| **Save** (`Ctrl+S`) | Writes the build into a `saves` folder. Updates the file if it changed |
| **Saves** menu | Top-right of the 3D view. Lists your saves, click to open, trash icon to delete |
| **Open** | Opens a build file from your computer |
| **Export file** | Saves a copy anywhere you choose |
| **Share code** | Gives you a code to send to a friend. Paste their code to open their build, with an option to save yours first |
| **New** | Starts an empty build named *Untitled 1, 2, 3...* so nothing gets overwritten |

The first time you save, your browser asks you to pick the project folder (a `saves` folder is created inside) or the `saves` folder itself. After that it remembers.
Your build is also autosaved in the browser. The `saves` folder is ignored by git.

---

## ⌨️ Keyboard shortcuts

| Key | Action |
|-----|--------|
| `1` - `8` | Choose tool |
| `R` | Rotate shape, or rotate selection / paste preview |
| `T` | Next shape |
| `W` `A` `S` `D` / `Q` `E` | Fly around / down and up |
| `F` | Re-center camera |
| `[` `]` | Layer down / up |
| `Ctrl+C` `Ctrl+X` `Ctrl+V` | Copy, cut, paste |
| `Delete` | Delete selection |
| `Ctrl+Z` `Ctrl+Y` | Undo, redo |
| `Ctrl+S` | Save |
| `Tab` / `Shift+Tab` | Hide or show left / right panel |
| `Esc` | Cancel or deselect |

---

## 📝 Notes

- Recipe data comes from the Eco wiki, shape names from ecogame.carbonitex.dev (Eco 14.3).
- Stairs, slopes and slabs keep their direction when rolled sideways, because the planner has no sideways version of them.

## 📄 License

MIT, see [`LICENSE`](LICENSE).
