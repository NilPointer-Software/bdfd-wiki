# $stickerData
Returns information about a sticker: one of the server's stickers, or one of Discord's standard stickers.

## Syntax
```
$stickerData[Sticker ID/Name;Property;(Guild ID)]
```

### Parameters
- `Sticker ID/Name` `(Type: String || Flag: Required)`: The sticker's ID, or the name of one of the server's stickers. Other stickers, such as Discord's standard ones, can only be found by ID.
- `Property` `(Type: Enum || Flag: Required)`: The information to return. See [Properties](#properties).
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: The server to look the sticker up in. Defaults to the current server. The bot has to be in that server.

### Properties
- `id`: The sticker's ID.
- `name`: The sticker's name.
- `description`: The sticker's description.
- `tags`: The tags Discord uses to suggest the sticker.
- `format`: The file format: `png`, `apng`, `gif` or `lottie`.
- `url`: A link to the sticker's file.
- `available`: Whether the sticker can be used (`true`/`false`). A server can lose some of its stickers when it loses boosts.
- `creatorID`: The ID of the user who added the sticker. Empty for standard stickers, and when the bot doesn't have the **Manage Expressions** permission.
- `guildID`: The ID of the server the sticker belongs to. Empty for standard stickers.
- `type`: `guild` for a server sticker, or `standard` for one of Discord's stickers.
- `packID`: The ID of the sticker pack a standard sticker belongs to. Empty for server stickers.

## Example
```
$nomention
Name: $stickerData[$message;name]
Description: $stickerData[$message;description]
Tags: $stickerData[$message;tags]
Format: $stickerData[$message;format]
Type: $stickerData[$message;type]
Created by: <@$stickerData[$message;creatorID]>
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Wave
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Name: Wave
    Description: A friendly wave
    Tags: wave
    Format: png
    Type: guild
    Created by: <@BDFD Support>
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

### Showing the Sticker
A sticker's `url` is Discord's own link to the sticker file, such as `https://media.discordapp.net/stickers/<sticker ID>.png` (`.gif` for GIF stickers, `.json` for Lottie stickers), not the link it was uploaded from. A PNG or GIF sticker's `url` can be used as an embed image:
```
$nomention
$title[$stickerData[$message;name]]
$description[$stickerData[$message;description]]
$image[$stickerData[$message;url]]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Wave
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  embed:
    title: Wave
    description: A friendly wave
    image: https://cdn.discordapp.com/embed/avatars/0.png
```

```admonish question title="What is this?"
How [`$title[]`](./title.md), [`$description[]`](./description.md) and [`$image[]`](./image.md) work?
```

### Standard Stickers
Discord's standard stickers are found by ID:
```
$nomention
$stickerData[749054660769218631;name] is a $stickerData[749054660769218631;type] sticker from the pack $stickerData[749054660769218631;packID].
```

``` discord yaml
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
    Wave is a standard sticker from the pack 847199849233514549.
```

```admonish fail title="It's important!"
- Names are case-sensitive. If two server stickers have the same name, the function returns an error, so use the sticker ID instead.
- Outside a server (for example in DMs), stickers can only be found by ID, unless you give a guild ID.
- A sticker that isn't found returns an error.
```

```admonish tip
To send a sticker, use [`$addMessageSticker[]`](./addMessageSticker.md). To list the server's stickers, use [`$serverStickers[]`](./serverStickers.md).
```
