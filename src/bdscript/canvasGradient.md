# $canvasGradient
Draws a box that fades from one color to another on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasGradient[Canvas ID;X;Y;Width;Height;From color;To color;(Direction;Corner radius)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the box.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the box.
- `Width` `(Type: Float || Flag: Required)`: Width of the box in pixels.
- `Height` `(Type: Float || Flag: Required)`: Height of the box in pixels.
- `From color` `(Type: Color || Flag: Required)`: The color the box starts with, as a hex code (e.g. `#5865F2`) or a color integer.
- `To color` `(Type: Color || Flag: Required)`: The color the box ends with.
- `Direction` `(Type: Enum || Flag: Vacantable)`: Which way the colors fade. Defaults to `horizontal`.
  - `horizontal`: from the left side to the right side.
  - `vertical`: from the top to the bottom.
  - `diagonal`: from the top-left corner to the bottom-right corner.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: How round the corners are, in pixels. Defaults to `0` (square corners). A radius of half the height gives round ends.

## Example
A vertical gradient as the background, and two smaller boxes on top of it: a horizontal one with round ends and a diagonal one with rounded corners:

```
$nomention
$canvasCreate[sunset;600;200]
$canvasGradient[sunset;0;0;600;200;#FF7E5F;#2B1055;vertical]
$canvasGradient[sunset;40;60;250;80;#5865F2;#EB459E;;40]
$canvasGradient[sunset;310;60;250;80;#57F287;#FEE75C;diagonal;16]
$canvasAttach[sunset]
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
  - url: ../assets/canvas/canvasGradient.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- Leave `Direction` empty to keep the default, like in the second box above.
- A gradient is always solid. For a see-through box in one color, use [`$canvasRect[]`](./canvasRect.md) with an `Opacity`.
```
