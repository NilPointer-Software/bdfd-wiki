# $forwardMessage
Forwards a message to a channel, like the "Forward" option in Discord.

## Syntax
```
$forwardMessage[Source channel ID;Message ID;(Target channel ID;Return ID)]
```

### Parameters
- `Source channel ID` `(Type: Snowflake || Flag: Required)`: The channel the message is in.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The message to forward.
- `Target channel ID` `(Type: Snowflake || Flag: Vacantable)`: The channel to forward the message to. Defaults to the current channel.
- `Return ID` `(Type: Bool || Flag: Optional)`: Whether to return the ID of the forwarded message. Defaults to `no`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory` (in the source channel)
- `sendmessages` (in the target channel)

## Example
```
$nomention
$var[id;$sendMessage[Server rules: be kind!;true]]
Forwarded message ID: $forwardMessage[$channelID;$var[id];;true]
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
    Server rules: be kind!
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    <i>➥ Forwarded</i>
    Server rules: be kind!
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Forwarded message ID: 1300000000000000002
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$sendMessage[]`](./sendMessage.md) and [`$channelID`](./channelID.md) work?
```
