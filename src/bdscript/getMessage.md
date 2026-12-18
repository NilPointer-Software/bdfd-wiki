# $getMessage
Gets data from the provided message.

## Syntax
```
$getMessage[Channel ID;Message ID;(Type)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel that this message belongs to.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The message to get the data from.
- `Type` `(Type: Enum || Flag: Optional)`: The message property to return. The default is `content`. Available message properties:
  - `content` - The content of this message.
  - `authorID` - The ID of the message author.
  - `username` - The username of the message author.
  - `avatar` - The avatar of the message author.
  - `timestamp` - The time when this message was sent.
  - `editedTimestamp` - The time when this message was last edited.
  - `type` - The message type.
  - `flags` - The message flags.
  - `pinned` - Whether this message is pinned.
  - `referenceID` - The ID of the message this message references.
  - `threadID` - The ID of the thread associated with this message.
  - `webhookID` - The ID of the webhook that sent this message.
  - `attachmentCount` - The number of attachments on this message.
  - `embedCount` - The number of embeds on this message.
  - `stickerIDs` - The IDs of the stickers on this message.
  - `isForwarded` - Whether this message was forwarded.

## Example
```
$nomention
$argsCheck[>2;Please provide a channel and message ID! Usage: `!quote (channel) (messageID)`]
$description[$getMessage[$findChannel[$message[1]];$message[2]]]
$color[#673ab7]
$authorIcon[$getMessage[$findChannel[$message[1]];$message[2];avatar]]
$author[$getMessage[$findChannel[$message[1]];$message[2];username]#$discriminator[$getMessage[$findChannel[$message[1]];$message[2];authorID]]]
```

![example](https://user-images.githubusercontent.com/69215413/122654424-3e078580-d119-11eb-9524-e68f08f787d7.png)
