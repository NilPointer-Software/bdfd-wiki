# $canvasRect
Draws a box on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasRect[Canvas ID;X;Y;Width;Height;Color;(Corner radius;Opacity;Border width)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the box.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the box.
- `Width` `(Type: Float || Flag: Required)`: Width of the box in pixels.
- `Height` `(Type: Float || Flag: Required)`: Height of the box in pixels.
- `Color` `(Type: Color || Flag: Required)`: Color of the box, as a hex code (e.g. `#5865F2`) or a color integer.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: How round the corners are, in pixels. Defaults to `0` (square corners). A radius of half the height gives round ends.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` (invisible) to `100` (solid). Defaults to `100`.
- `Border width` `(Type: Float || Flag: Vacantable)`: Draws only an outline this many pixels wide instead of a filled box. Up to `500`.

## Example
A solid box, a see-through box with rounded corners, and an outline on top of it:

```
$nomention
$canvasCreate[boxes;420;200;#FFFFFF]
$canvasRect[boxes;20;20;160;160;#5865F2]
$canvasRect[boxes;220;20;180;160;#57F287;24;60]
$canvasRect[boxes;240;40;140;120;#ED4245;12;;6]
$canvasAttach[boxes;boxes.png]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  attachments:
  - url: ../assets/canvas/canvasRect.png
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- Leave an optional argument empty to keep its default, like `Opacity` in the outline above.
- If the border is at least half the box's width or height, the box is drawn filled.
- For a box that fades between two colors, use [`$canvasGradient[]`](./canvasGradient.md).
```
