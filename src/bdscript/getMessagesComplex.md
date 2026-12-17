# $getMessages[]
Returns the IDs of up to 100 messages in a channel, newest first. You can list the messages that came before or after another message.

## Syntax
```
$getMessages[Channel ID;(Limit;Before;After;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to get the messages from. Uses the current channel when left empty.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many message IDs to return, from `1` to `100`. Defaults to `50`.
- `Before` `(Type: Snowflake || Flag: Vacantable)`: Only return messages sent before this message.
- `After` `(Type: Snowflake || Flag: Vacantable)`: Only return messages sent after this message.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the IDs. Defaults to `, `.

```admonish warning
Give either `Before` or `After`, not both. Without them, you get the newest messages in the channel. With `After`, you get the messages right after the given one, still listed newest first.
```

## Example
Getting the author of the message sent right before the command:
```
$nomention
The message before yours was sent by <@$getMessage[$channelID;$getMessages[$channelID;1;$messageID];authorID]>.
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
    The message before yours was sent by <@BDFD Support>.
```

Listing the messages the bot sends after the command, then deleting them:
```
$nomention
$var[a;$sendMessage[Apples;true]]
$var[b;$sendMessage[Bananas;true]]
$var[c;$sendMessage[Cherries;true]]
$textSplit[$getMessages[;3;;$messageID];, ]
Newest: $getMessage[$channelID;$splitText[1]]
Oldest: $getMessage[$channelID;$splitText[3]]
$deleteMessages[;$var[a];$var[b];$var[c]]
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
    Newest: Cherries
    Oldest: Apples
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`

```admonish question title="What is this?"
How [`$getMessage[]`](./getMessage.md), [`$sendMessage[]`](./sendMessage.md), [`$var[]`](./var.md), [`$textSplit[]`](./textSplit.md), [`$splitText[]`](./splitText.md) and [`$deleteMessages[]`](./deleteMessages.md) work?
```
