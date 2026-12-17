# $canvasCreate
Starts a canvas: an empty picture that you draw on with the other canvas functions and then send with [`$canvasAttach[]`](./canvasAttach.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasCreate[Canvas ID;Width;Height;(Color)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: A name you choose for the canvas, up to 100 characters long. The other canvas functions use it to know which canvas to draw on.
- `Width` `(Type: Integer || Flag: Required)`: Width of the picture in pixels, from 1 to 2000.
- `Height` `(Type: Integer || Flag: Required)`: Height of the picture in pixels, from 1 to 2000.
- `Color` `(Type: Color || Flag: Vacantable)`: Background color, as a hex code (e.g. `#2B2D31`) or a color integer. Leave it empty for a transparent background.

## How Canvases Work
1. Start a canvas with `$canvasCreate[]`.
2. Draw on it. Each function draws on top of what was drawn before it:
   - [`$canvasRect[]`](./canvasRect.md): boxes, with or without rounded corners
   - [`$canvasCircle[]`](./canvasCircle.md): circles and rings
   - [`$canvasLine[]`](./canvasLine.md): straight lines
   - [`$canvasGradient[]`](./canvasGradient.md): boxes that fade from one color to another
   - [`$canvasProgressBar[]`](./canvasProgressBar.md): bars filled to a percent
   - [`$canvasText[]`](./canvasText.md) and [`$canvasWrapText[]`](./canvasWrapText.md): text ([`$canvasMeasureText[]`](./canvasMeasureText.md) tells you how wide it will be)
   - [`$canvasImage[]`](./canvasImage.md), [`$canvasAvatar[]`](./canvasAvatar.md) and [`$canvasEmoji[]`](./canvasEmoji.md): pictures from a link, user avatars and custom emojis
   - [`$canvasBlur[]`](./canvasBlur.md): blurs everything drawn so far
3. Send it with [`$canvasAttach[]`](./canvasAttach.md). The picture is drawn at that moment and attached to the bot's response.

Positions and sizes are in pixels. `X` counts from the left edge and `Y` from the top edge, so `0;0` is the top-left corner. Anything drawn outside the canvas is cut off.

## Example
```
$nomention
$canvasCreate[banner;600;200;#2B2D31]
$canvasRect[banner;20;20;560;160;#5865F2;20]
$canvasText[banner;Welcome!;300;70;48;#FFFFFF;center]
$canvasAttach[banner]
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
  - url: ../assets/canvas/canvasCreate.jpg
```

```admonish question title="What is this?"
How [`$canvasRect[]`](./canvasRect.md), [`$canvasText[]`](./canvasText.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish warning title="Canvas limits"
- A command can create up to **2** canvases, each with its own ID.
- A canvas can be up to **2000** pixels wide and high, and up to **1,500,000** pixels in total (width × height). For example, `1500;1000` works, `1500;1500` doesn't.
- A canvas can have up to **50** drawing steps, and up to **6** images, avatars and emojis in total.
```

```admonish info title="How many pictures a bot can draw"
A picture is drawn when [`$canvasAttach[]`](./canvasAttach.md) runs. Bots with premium can draw **5** pictures per minute, other bots **1** picture every **3** minutes. Over that limit, `$canvasAttach[]` returns an error. Creating and drawing on a canvas that is never attached doesn't count.
```
