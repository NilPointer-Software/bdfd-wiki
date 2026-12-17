# $canvasAttach
Draws a canvas made with [`$canvasCreate[]`](./canvasCreate.md) and attaches the picture to the bot's response message.

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasAttach[Canvas ID;(File name)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw.
- `File name` `(Type: String || Flag: Vacantable)`: The name of the attached file. It must end with `.jpg`, `.jpeg` or `.png`, which also picks the format. Defaults to `canvas.jpg`.

```admonish tip title="JPG or PNG?"
- `.jpg` files are smaller. Transparent parts of the canvas turn white.
- `.png` files keep transparency, so pick PNG for canvases without a background color.
```

## Example
The picture is attached as a file. To show it inside an embed instead, use its file name with `attachment://` in [`$image[]`](./image.md):

```
$nomention
$canvasCreate[card;400;150;#5865F2]
$canvasRect[card;20;20;360;110;#FFFFFF;16;30]
$canvasAttach[card;card.png]
$title[Your card]
$image[attachment://card.png]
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
  embed:
    title: Your card
    image: ../assets/canvas/canvasAttach.png
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md), [`$canvasRect[]`](./canvasRect.md), [`$title[]`](./title.md) and [`$image[]`](./image.md) work?
```

```admonish info title="How many pictures a bot can draw"
Bots with premium can draw **5** pictures per minute, other bots **1** picture every **3** minutes. Over that limit, `$canvasAttach[]` returns an error.
```

```admonish warning
- Once attached, a canvas can't be drawn on or attached again.
- A message can have up to **10** attachments, and each one needs a different file name.
- A canvas can't be attached inside [`$async`](../guides/general/bds2/asyncScopes.md). Attach it after `$await[]`.
- Drawing can fail with an error when too many pictures are being drawn at once, or when a picture takes too long to draw. Try again later, or use fewer or smaller steps.
```
