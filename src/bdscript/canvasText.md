# $canvasText
Draws one line of text on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasText[Canvas ID;Text;X;Y;Size;(Color;Align;Max width;Font)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Text` `(Type: String || Flag: Emptiable)`: The text to draw, up to **500** characters. New lines are drawn as spaces. For text over several lines, use [`$canvasWrapText[]`](./canvasWrapText.md).
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas. Which part of the text is placed there depends on `Align`.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the text.
- `Size` `(Type: Float || Flag: Required)`: Font size in pixels, from `8` to `200`.
- `Color` `(Type: Color || Flag: Vacantable)`: Color of the text, as a hex code (e.g. `#FEE75C`) or a color integer. Defaults to white.
- `Align` `(Type: Enum || Flag: Vacantable)`: Which part of the text is placed at `X`. Defaults to `left`.
  - `left`: the text starts at `X`.
  - `center`: the middle of the text is at `X`.
  - `right`: the text ends at `X`.
- `Max width` `(Type: Float || Flag: Vacantable)`: The widest the text may be, in pixels. Wider text is drawn in a smaller size so it fits. Leave it empty for no limit.
- `Font` `(Type: Enum || Flag: Vacantable)`: The font of the text. Defaults to `regular`.
  - `regular`: Roboto.
  - `bold`: Roboto Bold.
  - `orbitron`: Orbitron, a wide futuristic font. It has only a few accented letters and no Cyrillic.

## Examples
### Example #1
The three alignments and fonts:

```
$nomention
$canvasCreate[text;600;200;#2B2D31]
$canvasText[text;Left, regular;20;20;32]
$canvasText[text;Centered and bold;300;80;32;#FEE75C;center;;bold]
$canvasText[text;Right, Orbitron;580;140;32;#57F287;right;;orbitron]
$canvasAttach[text]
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
  - url: ../assets/canvas/canvasText1.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

### Example #2
With a `Max width`, text the user typed always stays inside its box. Here the text is centered in a 360-pixel-wide box and may be up to 320 pixels wide:

```
$nomention
$canvasCreate[name;400;100;#2B2D31]
$canvasRect[name;20;20;360;60;#5865F2;12]
$canvasText[name;$message;200;35;32;;center;320;bold]
$canvasAttach[name]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example This sentence is much too long for the box
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  attachments:
  - url: ../assets/canvas/canvasText2.jpg
```

```admonish question title="What is this?"
How [`$canvasRect[]`](./canvasRect.md) and [`$message`](./message.md) work?
```

```admonish tip
- Text made smaller to fit still starts at `Y`, so it sits a little higher in its box than text at full size.
- Text that is still too wide at size `8` is cut off and ends with `…`.
- To know how wide text will be before drawing it, use [`$canvasMeasureText[]`](./canvasMeasureText.md).
```

```admonish warning
Letters the font doesn't have, such as emojis or Chinese and Japanese characters, are left out. The rest of the text is still drawn.
```
