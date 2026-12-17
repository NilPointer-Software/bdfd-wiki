# $canvasImage
Draws an image from a link on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasImage[Canvas ID;Url;X;Y;Width;Height;(Corner radius;Fit;Opacity)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Url` `(Type: URL || Flag: Required)`: Link to the image, starting with `http://` or `https://`. It must point to the image file itself (PNG, JPEG, WebP or GIF), not to a web page that shows it.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the image.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the image.
- `Width` `(Type: Float || Flag: Required)`: Width of the box the image is drawn in, in pixels.
- `Height` `(Type: Float || Flag: Required)`: Height of the box the image is drawn in, in pixels.
- `Corner radius` `(Type: Float || Flag: Vacantable)`: How round the corners of the image are, in pixels. Defaults to `0` (square corners).
- `Fit` `(Type: Enum || Flag: Vacantable)`: What happens when the image has a different shape than the box. Defaults to `cover`.
  - `cover`: fills the whole box and cuts off the parts of the image that stick out, keeping its middle.
  - `contain`: shows the whole image as big as it fits, in the middle of the box. The rest of the box stays empty.
  - `stretch`: squeezes or stretches the image to the exact size of the box.
- `Opacity` `(Type: Float || Flag: Vacantable)`: From `0` (invisible) to `100` (solid). Defaults to `100`.

## Example
The same square image in three wide boxes: with `cover`, with `contain`, and with `stretch`, rounded corners and half opacity:

```
$nomention
$canvasCreate[fits;660;160;#2B2D31]
$canvasImage[fits;https://cdn.discordapp.com/embed/avatars/0.png;20;20;200;120]
$canvasImage[fits;https://cdn.discordapp.com/embed/avatars/0.png;230;20;200;120;;contain]
$canvasImage[fits;https://cdn.discordapp.com/embed/avatars/0.png;440;20;200;120;16;stretch;50]
$canvasAttach[fits]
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
  - url: ../assets/canvas/canvasImage.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- To draw a user's avatar or a custom emoji, use [`$canvasAvatar[]`](./canvasAvatar.md) or [`$canvasEmoji[]`](./canvasEmoji.md) instead of a link.
- With `contain`, the rounded corners are on the image itself, not on the box around it.
```

## Supported Images
```admonish warning title="Image limits"
- PNG, JPEG, WebP and GIF images work. Only the first frame of an animated GIF is drawn.
- An image can be up to **2048** pixels wide and high, and up to **2,500,000** pixels in total.
- The images of one canvas can be up to **4 MB** together.
- Lossless WebP images can only be about **130 KB**. Use PNG or JPEG for bigger ones.
- A canvas can have up to **6** images, avatars and emojis in total, also when they use the same link.
- Several large images on one canvas can be refused as too big in total. Use smaller images if that happens.
```

```admonish info
The image is downloaded when [`$canvasAttach[]`](./canvasAttach.md) runs, so a broken link or an unsupported image gives an error there, for example `Image 1: the image could not be downloaded`. The number counts the images, avatars and emojis of the canvas in the order they were added.
```
