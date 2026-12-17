# $suppressEmbeds[]
Hides the link previews (embeds) on a message that was already sent, or shows them again. Leave both IDs empty to change the bot's response instead, like [`$suppressEmbeds`](./suppressEmbeds.md).

## Syntax
```
$suppressEmbeds[Channel ID;Message ID;(Suppress)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the message is in. Uses the current channel when left empty.
- `Message ID` `(Type: Snowflake || Flag: Emptiable)`: The message to change. When both IDs are left empty, the bot's response is changed.
- `Suppress` `(Type: Bool || Flag: Vacantable)`: `yes` hides the embeds, `no` shows them again. Defaults to `yes`.

## Example
Hiding the link preview on the message that ran the command:
```
$nomention
$suppressEmbeds[$channelID;$messageID]
I hid the link preview on your message.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <a href="https://wiki.botdesignerdiscord.com">https://wiki.botdesignerdiscord.com</a>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    I hid the link preview on your message.
```

```admonish warning
Hiding embeds hides all of them, including embeds the bot made with functions like [`$title[]`](./title.md). Using `no` brings them back.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managemessages` (only for messages sent by other users)
