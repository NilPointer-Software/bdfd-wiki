# $addSticker
Adds a sticker to the server from an image link. It can also return the new sticker's ID.

## Syntax
```
$addSticker[Name;Url;Tags;(Description;Return sticker ID;Guild ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The name of the new sticker, 2-30 characters long.
- `Url` `(Type: URL || Flag: Required)`: A link to the sticker file. The file in the link has to be a `.png`, `.apng`, `.gif` or `.json` (Lottie) file.
- `Tags` `(Type: String || Flag: Required)`: The tags Discord uses to suggest the sticker when someone types, up to 200 characters.
- `Description` `(Type: String || Flag: Vacantable)`: The description of the sticker. Leave it empty for none, or use 2-100 characters.
- `Return sticker ID` `(Type: Bool || Flag: Vacantable)`: Whether to return the new sticker's ID (`yes`/`no`). Defaults to `no`.
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: The server to add the sticker to. Defaults to the current server. The bot has to be in that server.

```admonish note title="Permissions"
The bot needs the **Manage Expressions** permission in the server.
```

```admonish warning title="Limits"
- The file can be up to **512 KB**. Discord recommends a 320x320 image.
- The number of sticker slots depends on the server's boost level: **5** without boosts, **15** at level 1, **30** at level 2 and **60** at level 3.
- Discord only accepts Lottie (`.json`) stickers in verified and partnered servers.
```

## Example
```
$nomention
Added a new sticker with ID `$addSticker[Wave;$message[1];wave;A friendly wave;yes]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://cdn.discordapp.com/embed/avatars/0.png
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Added a new sticker with ID <code>1300000000000000001</code>.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

```admonish tip
To send the new sticker in a message, use [`$addMessageSticker[]`](./addMessageSticker.md) with the returned ID. To change or delete it later, see [`$modifySticker[]`](./modifySticker.md) and [`$deleteStickers[]`](./deleteStickers.md).
```

```admonish fail title="It's important!"
- A name, description or tags of the wrong length, or a link with another file extension, returns an error and no sticker is added.
- When all sticker slots are used, Discord refuses the new sticker and the function returns Discord's error.
```
