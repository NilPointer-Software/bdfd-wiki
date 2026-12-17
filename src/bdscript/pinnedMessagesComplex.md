# $pinnedMessages[]
Returns the IDs of the pinned messages in a channel, most recently pinned first.

## Syntax
```
$pinnedMessages[Channel ID;(Separator;Limit)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to get the pinned messages from. Uses the current channel when left empty.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the IDs. Defaults to `, `.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many IDs to return, from `1` to `250`. Defaults to `50`.

```admonish info
A channel can have up to 250 pinned messages, so a `Limit` of `250` always returns all of them. Returns nothing when the channel has no pinned messages.
```

## Example
Pinning two new messages, showing the latest pin and all pins, then unpinning and deleting them (Discord's "pinned a message" notices stay in the channel):
```
$nomention
$var[first;$sendMessage[Event starts at 6 PM;true]]
$var[second;$sendMessage[Read the rules first;true]]
$pinMessage[$channelID;$var[first]]
$pinMessage[$channelID;$var[second]]
Latest pin: $getMessage[$channelID;$pinnedMessages[$channelID;;1]]
All pins: $pinnedMessages[$channelID; | ]
$unpinMessage[$channelID;$var[first]]
$unpinMessage[$channelID;$var[second]]
$deleteMessages[$channelID;$var[first];$var[second]]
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
    Latest pin: Read the rules first
    All pins: 1582871337272352931 | 1582871335632380095 | 1326338141656711290
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`

```admonish question title="What is this?"
How [`$sendMessage[]`](./sendMessage.md), [`$var[]`](./var.md), [`$pinMessage[]`](./pinMessageComplex.md), [`$getMessage[]`](./getMessage.md), [`$unpinMessage[]`](./unpinMessage.md) and [`$deleteMessages[]`](./deleteMessages.md) work?
```
