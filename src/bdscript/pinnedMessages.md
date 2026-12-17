# $pinnedMessages
Returns the IDs of the pinned messages in the current channel, most recently pinned first, separated by `, `. Returns up to 50 IDs.

## Syntax
```
$pinnedMessages
```

## Example
Pinning a new message, listing the pins, then unpinning and deleting the message again (Discord's "pinned a message" notice stays in the channel):
```
$nomention
$var[id;$sendMessage[Remember to drink water!;true]]
$pinMessage[$channelID;$var[id]]
Pinned messages: $pinnedMessages
$unpinMessage[$channelID;$var[id]]
$deleteMessage[$channelID;$var[id]]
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
    Pinned messages: 1582871240664678493, 1326338141656711290
```

```admonish info
Returns nothing when the channel has no pinned messages. To choose the channel, the separator or how many IDs to get, use [`$pinnedMessages[]`](./pinnedMessagesComplex.md).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`

```admonish question title="What is this?"
How [`$sendMessage[]`](./sendMessage.md), [`$var[]`](./var.md), [`$pinMessage[]`](./pinMessageComplex.md), [`$unpinMessage[]`](./unpinMessage.md) and [`$deleteMessage[]`](./deleteMessage.md) work?
```
