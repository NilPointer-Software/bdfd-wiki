# $deleteMessages
Deletes several messages of one channel at once.

## Syntax
```
$deleteMessages[Channel ID;Message ID;...]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the messages are in. Defaults to the current channel.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The IDs of the messages to delete. Separate multiple IDs using `;`.

```admonish warning title="Limits"
- Up to **100** messages can be deleted at once. Repeated IDs are skipped.
- Discord only deletes messages in bulk if they're less than **14** days old. Use [`$deleteMessage[]`](./deleteMessage.md) for older messages. A single message ID is deleted like with `$deleteMessage[]`, so it can be of any age.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managemessages`

## Example
```
$nomention
$var[first;$sendMessage[First message;true]]
$var[second;$sendMessage[Second message;true]]
$var[third;$sendMessage[Third message;true]]
$deleteMessages[;$var[first];$var[second];$var[third]]
Deleted 3 messages!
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
    Deleted 3 messages!
```

The three messages are sent and then deleted together, so only the response stays in the channel.

```admonish question title="What is this?"
How [`$var[]`](./var.md) and [`$sendMessage[]`](./sendMessage.md) work?
```
