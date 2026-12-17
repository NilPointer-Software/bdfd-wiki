# $canvasCircle
Draws a circle on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasCircle[Canvas ID;X;Y;Radius;Color;(Opacity;Border width)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the center of the circle.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the center of the circle.
- `Radius` `(Type: Float || Flag: Required)`: Distance from the center to the edge, in pixels.
- `Color` `(Type: Color || Flag: Required)`: Color of the circle, as a hex code (e.g. `#ED4245`) or a color integer.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` (invisible) to `100` (solid). Defaults to `100`.
- `Border width` `(Type: Float || Flag: Vacantable)`: Draws only a ring this many pixels wide instead of a filled circle. Up to `500`.

```admonish info
`X` and `Y` are the **center** of the circle, not its top-left corner like in [`$canvasRect[]`](./canvasRect.md).
```

## Example
A target on a transparent canvas, with a black ring around it:

```
$nomention
$canvasCreate[target;300;300]
$canvasCircle[target;150;150;140;#ED4245]
$canvasCircle[target;150;150;100;#FFFFFF]
$canvasCircle[target;150;150;60;#ED4245;80]
$canvasCircle[target;150;150;140;#000000;;4]
$canvasAttach[target;target.png]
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
  - url: ../assets/canvas/canvasCircle.png
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- The file name ends with `.png` so the corners around the target stay transparent. With `.jpg` they would be white.
- If the border is at least as wide as the radius, the circle is drawn filled.
```
