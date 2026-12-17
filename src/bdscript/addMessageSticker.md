# $addMessageSticker
Adds a sticker to the bot's response message. The sticker can be one of the server's stickers or one of Discord's standard stickers.

## Syntax
```
$addMessageSticker[Sticker ID/Name]
```

### Parameters
- `Sticker ID/Name` `(Type: String || Flag: Required)`: The ID of the sticker, or the name of one of the server's stickers. Names are matched without case sensitivity.

```admonish warning title="Limits"
- A message can have up to **3** stickers. Adding the same sticker twice adds it once.
- Stickers from other servers can't be sent.
```

## Example
This adds Discord's standard "Wave" sticker:

```
$nomention
$addMessageSticker[749054660769218631]
Hi!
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
    Hi!
  attachments:
  - url: https://placehold.co/160x160/png?text=Wave+sticker
```

The response can also be just the sticker, without any text.

```admonish fail title="It's important!"
- Looking a sticker up by name only works in a server. If no sticker has that name, the function returns an error, for example `No sticker named "party cat" found in this server`. If two stickers share the name, use the sticker ID instead.
- Discord doesn't allow stickers in slash command, button or select menu responses.
- Stickers can't be sent in [Components V2](./addContainer.md) messages.
```
