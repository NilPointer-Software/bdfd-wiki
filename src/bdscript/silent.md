# $silent
Sends the bot's response message without push and desktop notifications, like starting a message with `@silent` in Discord.

## Syntax
```
$silent
```

## Example
```
$nomention
$silent
This message does not send a notification.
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
    This message does not send a notification.
```

```admonish info
- Mentioned users and roles still see the mention in the channel but don't get a sound or a push notification for it.
- `$silent` only changes the response message. Messages sent with other functions, such as [`$sendMessage[]`](./sendMessage.md), still notify as usual.
```
