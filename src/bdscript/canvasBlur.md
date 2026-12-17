# $canvasBlur
Blurs everything drawn so far on a canvas made with [`$canvasCreate[]`](./canvasCreate.md). Anything drawn after it stays sharp, so you can blur a background and put text on top of it.

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasBlur[Canvas ID;(Amount)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to blur.
- `Amount` `(Type: Integer || Flag: Vacantable)`: How strong the blur is, from `1` to `50`. Defaults to `10`.

## Example
A circle and a box are blurred, then text is drawn on top of them:

```
$nomention
$canvasCreate[blurry;400;200;#FFFFFF]
$canvasCircle[blurry;120;100;60;#5865F2]
$canvasRect[blurry;220;40;140;120;#ED4245;12]
$canvasBlur[blurry;8]
$canvasText[blurry;Behind glass;200;80;40;#000000;center]
$canvasAttach[blurry]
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
  - url: ../assets/canvas/canvasBlur.jpg
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md), [`$canvasCircle[]`](./canvasCircle.md), [`$canvasRect[]`](./canvasRect.md), [`$canvasText[]`](./canvasText.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish warning
- A canvas can be blurred up to **2** times.
- The blur covers the whole canvas, not just one part of it.
```
