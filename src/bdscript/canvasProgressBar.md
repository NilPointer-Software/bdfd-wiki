# $canvasProgressBar
Draws a bar that is filled to the given percent on a canvas made with [`$canvasCreate[]`](./canvasCreate.md). Useful for XP, level and health bars.

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasProgressBar[Canvas ID;X;Y;Width;Height;Percent;Color;(Background color;Corner radius)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the bar.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the bar.
- `Width` `(Type: Float || Flag: Required)`: Width of the whole bar in pixels.
- `Height` `(Type: Float || Flag: Required)`: Height of the bar in pixels.
- `Percent` `(Type: Float || Flag: Required)`: How much of the bar is filled, from `0` to `100`. Decimals like `42.5` work.
- `Color` `(Type: Color || Flag: Required)`: Color of the filled part, as a hex code (e.g. `#57F287`) or a color integer.
- `Background color` `(Type: Color || Flag: Vacantable)`: Color of the empty part. Defaults to `#2C2F33`.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: How round the corners are, in pixels. Defaults to half the height, which gives round ends. `0` gives square corners.

## Example
A bar filled to 75% with the default background and round ends, and a bar filled to 30% with a light background and slightly rounded corners:

```
$nomention
$canvasCreate[level;500;130;#FFFFFF]
$canvasProgressBar[level;20;20;460;30;75;#57F287]
$canvasProgressBar[level;20;80;460;30;30;#5865F2;#E3E5E8;6]
$canvasAttach[level]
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
  - url: ../assets/canvas/canvasProgressBar.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- To fill the bar from a value, work out the percent first, e.g. `$calculate[$getUserVar[XP]*100/$getUserVar[NextLevelXP]]` with [`$calculate[]`](./calculate.md).
- A percent above `100` draws a full bar, and `0` or below draws only the empty bar.
```

```admonish info
A filled bar counts as **2** of the canvas's **50** drawing steps (the background and the filled part), an empty one as **1**. See the [canvas limits](./canvasCreate.md#admonition-canvas-limits).
```
