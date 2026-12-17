# $canvasAvatar
Draws a user's avatar on a canvas made with [`$canvasCreate[]`](./canvasCreate.md).

```admonish danger title="BDScript 2"
Can only be used in **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**.
```

## Syntax
```
$canvasAvatar[Canvas ID;User ID;X;Y;Size;(Shape)]
```

### Parameters
- `Canvas ID` `(Type: String || Flag: Required)`: The ID of the canvas to draw on.
- `User ID` `(Type: Snowflake || Flag: Required)`: The ID of the user whose avatar is drawn.
- `X` `(Type: Float || Flag: Required)`: Pixels from the left edge of the canvas to the left side of the avatar.
- `Y` `(Type: Float || Flag: Required)`: Pixels from the top edge of the canvas to the top of the avatar.
- `Size` `(Type: Float || Flag: Required)`: Width and height of the avatar in pixels.
- `Shape` `(Type: Enum || Flag: Vacantable)`: The shape of the avatar. Defaults to `circle`.
  - `circle`: a round avatar, like in Discord.
  - `rounded`: a square with rounded corners.
  - `square`: a square with sharp corners.

```admonish info
Unlike [`$canvasCircle[]`](./canvasCircle.md), `X` and `Y` are the **top-left corner** of the avatar, not its center.
```

## Example
The author's avatar in all three shapes, on a transparent canvas:

```
$nomention
$canvasCreate[profile;420;140]
$canvasAvatar[profile;$authorID;20;20;100]
$canvasAvatar[profile;$authorID;160;20;100;rounded]
$canvasAvatar[profile;$authorID;300;20;100;square]
$canvasAttach[profile;profile.png]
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
  - url: ../assets/canvas/canvasAvatar.png
```

```admonish question title="What is this?"
How [`$canvasCreate[]`](./canvasCreate.md), [`$authorID`](./authorID.md) and [`$canvasAttach[]`](./canvasAttach.md) work?
```

```admonish tip
- The file name ends with `.png` so the corners around the round avatar stay transparent. With `.jpg` they would be white.
- To get the ID of a mentioned user, use [`$mentioned[]`](./mentioned.md) or [`$findUser[]`](./findUser.md).
```

## Notes
```admonish warning
- The user's main avatar is drawn, not the one they set for a server. Animated avatars are drawn as a still picture, and users without an avatar get Discord's default one.
- If no user has the given ID, the function returns the error `User not found`.
- Avatars count toward the **6** images, avatars and emojis a canvas can have. See the [canvas limits](./canvasCreate.md#admonition-canvas-limits).
```
