# Scene backgrounds: how to change or add one

Every game page links one scene file as the last stylesheet in its `<head>`,
for example `<link rel="stylesheet" href="../shared/scenes/pompeii.css">`.
The homepages (`index.html`, `greek/index.html`) have no scene on purpose.

- `parts.py`: the drawing pieces (temples, ships, trees, hills, and so on).
- `scenes.py`: the 49 scenes. Each has a sky, a picture for the left and the
  right edge of the screen, a strip of ground, an optional pattern (ash, stars,
  bees, rain...) and, for the darker scenes, a pale veil down the middle so
  text never sits on a dark patch.
- `mapping.py`: which page uses which scene.
- `build.py`: writes the CSS and SVG files. Run from this folder:
  `python3 build.py ..`
- `apply.py`: adds or updates the scene link on every page in `mapping.py`
  (edit the `root` path at the top first).

To add a scene for a new game: add a `scene(...)` entry in `scenes.py`, add the
page to `mapping.py`, then run `build.py` and `apply.py`.

## The shared look and the living scenery

- `../look.css` is the art style for every game page: fresco panels on Latin
  pages, Greek-key (black- and red-figure) panels on Greek pages, marble
  buttons, bronze for the main action, terracotta for a chosen option,
  inscription-style titles, a clear question font (`--f-question`) and the
  fade-in between screens. `img/meander.svg` and `img/marble.svg` are drawn by
  hand, not by `build.py`.
- `../../flair.js` (loaded by both copies of `redi.js`) adds the character in
  the corner, the walkers, the glow on a right answer, the escape-room sky that
  darkens as the clock runs down, and the finish celebration. It only watches
  the page and never changes how a game works. With "reduce motion" switched
  on, nothing moves.
