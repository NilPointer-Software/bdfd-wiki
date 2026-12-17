# $getMessages
Returns the IDs of the last 50 messages in the current channel, newest first, separated by `, `.

## Syntax
```
$getMessages
```

## Example
```
$nomention
$textSplit[$getMessages;, ]
I loaded the last $getTextSplitLength messages in this channel.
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
    I loaded the last 50 messages in this channel.
```

```admonish info
The list includes the message that ran the command, but not the bot's response, which is sent after the code runs. To choose the channel, the number of messages or a separator, or to list messages before or after another message, use [`$getMessages[]`](./getMessagesComplex.md).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`

```admonish question title="What is this?"
How [`$textSplit[]`](./textSplit.md) and [`$getTextSplitLength`](./getTextSplitLength.md) work?
```
