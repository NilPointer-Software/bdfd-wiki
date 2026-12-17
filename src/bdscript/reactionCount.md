# $reactionCount
Returns how many users reacted to a message with the given emoji. Returns `0` if nobody did.

## Syntax
```
$reactionCount[Channel ID;Message ID;Emoji;(Type)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel that the message belongs to.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The message to count the reactions of.
- `Emoji` `(Type: Emoji || Flag: Required)`: The emoji to count.
- `Type` `(Type: Enum || Flag: Optional)`: Which reactions to count. Defaults to `all`.
  - `all`: Normal reactions and super reactions together.
  - `normal`: Only normal reactions.
  - `burst`: Only super reactions.

## Example
```
$nomention
🍕 reactions: $reactionCount[$channelID;$message[1];🍕]
Super reactions: $reactionCount[$channelID;$message[1];🍕;burst]
🍔 reactions: $reactionCount[$channelID;$message[1];🍔]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    Pizza tonight?
  reactions:
    - emoji: https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f355.png
      name: ":pizza:"
      count: 2
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1216863258708021248
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    🍕 reactions: 2
    Super reactions: 0
    🍔 reactions: 0
```

```admonish question title="What is this?"
How [`$channelID`](./channelID.md) and [`$message[]`](./messageComplex.md) works?
```

```admonish tip
To get the users who reacted instead of a number, use [`$getReactions[]`](./getReactions.md).
```
