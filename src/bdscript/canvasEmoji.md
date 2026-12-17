# $canvasEmoji
Draws a custom emoji on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasEmoji[Canvas ID;Emoji;X;Y;Size]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `Emoji` `(Type: Emoji || Flag: Required)`: A custom emoji, written the way Discord sends it in messages: `<:name:ID>`, or `<a:name:ID>` for an animated one. A custom emoji a user types in their message arrives in this form, and [`$customEmoji[]`](./customEmoji.md) returns one of the server's emojis in it.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the emoji.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the emoji.
- `Size` `(Type: Float || Flag: Required)`: Width and height of the emoji in pixels.

## Example
The emoji the user sent, next to a line of text:

```
$nomention
$canvasCreate[badge;300;120;#2B2D31]
$canvasEmoji[badge;$message;20;20;80]
$canvasText[badge;Welcome!;120;40;32;;;;bold]
$canvasAttach[badge]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <e:https://avatars.githubusercontent.com/u/63750675>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  attachments:
  - url: ../assets/canvas/canvasEmoji.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md), [`$message`](./message.md), [`$canvasText[]`](./canvasText.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish warning
- Standard emojis such as 😀 can't be drawn. They give the error `Only custom server emojis can be drawn`.
- Animated emojis are drawn as a still picture.
- An emoji that isn't square keeps its shape and is centered in the `Size` × `Size` box.
- Emojis count toward the **6** images, avatars and emojis a canvas can have. See the [canvas limits](./canvasCreate.md#admonition-canvas-limits).
```

```admonish info
The emoji is downloaded when [`$canvasAttach[]`](./canvasAttach.md) runs, so an emoji that was deleted gives an error there, for example `Image 1: the image could not be downloaded`.
```
