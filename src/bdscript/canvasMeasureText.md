# $canvasMeasureText
Returns how wide [`$canvasText[]`](./canvasText.md) would draw the text, in pixels. Use it to size boxes or canvases to fit the text.

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasMeasureText[Text;Size;(Font)]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to measure, up to **500** characters.
- `Size` `(Type: Float || Flag: Required)`: Font size in pixels, from `8` to `200`.
- `Font` `(Type: Enum || Flag: Vacantable)`: `regular`, `bold` or `orbitron`, like in [`$canvasText[]`](./canvasText.md). Defaults to `regular`.

## Examples
### Example #1
The same text is wider in some fonts than in others:

```
$nomention
Regular: $canvasMeasureText[Hello, world!;32]
Bold: $canvasMeasureText[Hello, world!;32;bold]
Orbitron: $canvasMeasureText[Hello, world!;32;orbitron]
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
  content: |
    Regular: 175
    Bold: 180
    Orbitron: 216
```

### Example #2
A label exactly as wide as the user's text, plus 20 pixels on each side:

```
$nomention
$var[width;$sum[$canvasMeasureText[$message;32;bold];40]]
$canvasCreate[tag;$var[width];60]
$canvasRect[tag;0;0;$var[width];60;#5865F2;30]
$canvasText[tag;$message;20;12;32;;;;bold]
$canvasAttach[tag;tag.png]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Level 12
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  attachments:
  - url: ../assets/canvas/canvasMeasureText.png
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$sum[]`](./sum.md), [`$message`](./message.md), [`$canvasCreate[]`](./canvasCreate.md), [`$canvasRect[]`](./canvasRect.md), [`$canvasText[]`](./canvasText.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish info
- The width is rounded up to a whole number of pixels.
- The text is measured on one line, the way [`$canvasText[]`](./canvasText.md) draws it without a `Max width`: new lines count as spaces, and letters the font doesn't have count as nothing.
- It doesn't need a canvas and doesn't count toward the pictures a bot can draw.
```
