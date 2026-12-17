# $canvasLine
Draws a straight line between two points on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasLine[Canvas ID;X1;Y1;X2;Y2;Color;(Width;Opacity)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X1` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to where the line starts.
- `Y1` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to where the line starts.
- `X2` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to where the line ends.
- `Y2` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to where the line ends.
- `Color` `(Type: Color || Flag: Required)`: Color of the line, as a hex code (e.g. `#5865F2`) or a color integer.
- `Width` `(Type: Float || Flag: Vacantable)`: How thick the line is, in pixels, up to `500`. Defaults to `2`.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` (invisible) to `100` (solid). Defaults to `100`.

## Example
A simple line chart: a gray axis and three connected lines, the last one half see-through:

```
$nomention
$canvasCreate[chart;400;200;#FFFFFF]
$canvasLine[chart;20;180;380;180;#99AAB5]
$canvasLine[chart;20;180;140;100;#5865F2;4]
$canvasLine[chart;140;100;260;130;#5865F2;4]
$canvasLine[chart;260;130;380;30;#5865F2;4;50]
$canvasAttach[chart]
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
  - url: ../assets/canvas/canvasLine.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish info
The ends of a line are flat and stop exactly at the start and end points.
```
