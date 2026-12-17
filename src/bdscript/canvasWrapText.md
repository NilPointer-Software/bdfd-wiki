# $canvasWrapText
Draws text over several lines on a canvas made with [`$canvasCreate[]`](./canvasCreate.md). Lines are broken between words so that each line fits in the given width.

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasWrapText[Canvas ID;Text;X;Y;Width;Size;(Color;Align;Max lines;Font)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Text` `(Type: String || Flag: Emptiable)`: The text to draw, up to **500** characters. A new line in the text always starts a new line on the canvas.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the text box.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the first line.
- `Width` `(Type: Float || Flag: Required)`: Width of the text box in pixels. A word too long for one line is split.
- `Size` `(Type: Float || Flag: Required)`: Font size in pixels, from `8` to `200`. Each line is `Size` × 1.25 pixels below the one before it, e.g. 35 pixels for size `28`.
- `Color` `(Type: Color || Flag: Vacantable)`: Color of the text, as a hex code (e.g. `#FFFFFF`) or a color integer. Defaults to white.
- `Align` `(Type: Enum || Flag: Vacantable)`: Where each line goes in the text box. Defaults to `left`.
  - `left`: lines start at the left side of the box.
  - `center`: lines are centered in the box.
  - `right`: lines end at the right side of the box.
- `Max lines` `(Type: Integer || Flag: Vacantable)`: The most lines that are drawn, from `2` to `50`. Defaults to `10`. If the text needs more, the last line ends with `…`.
- `Font` `(Type: Enum || Flag: Vacantable)`: Defaults to `regular`.
  - `regular`: Roboto.
  - `bold`: Roboto Bold.
  - `orbitron`: Orbitron, a wide futuristic font. It has only a few accented letters and no Cyrillic.

## Example
The user's text, centered in a box and cut off after 4 lines:

```
$nomention
$canvasCreate[quote;500;220;#2B2D31]
$canvasRect[quote;20;20;460;180;#5865F2;16]
$canvasWrapText[quote;$message;40;40;420;28;#FFFFFF;center;4]
$canvasAttach[quote]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Canvas text wraps by itself: words that don't fit on a line move to the next one, and text that needs more lines than allowed ends with three dots.
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  attachments:
  - url: ../assets/canvas/canvasWrapText.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md), [`$canvasRect[]`](./canvasRect.md), [`$message`](./message.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- The text box has no fixed height: `Max lines` × `Size` × 1.25 pixels is the most room the text takes up. In the example, 4 lines of size `28` need up to 140 pixels.
- For a single line that is made smaller instead of wrapped, use [`$canvasText[]`](./canvasText.md).
```

```admonish warning
Letters the font doesn't have, such as emojis or Chinese and Japanese characters, are left out. The rest of the text is still drawn.
```
