# $endPoll
Ends a poll the bot sent before its time runs out. Nobody can vote anymore, and Discord posts a message with the results in the channel, as it does when a poll ends on its own.

## Syntax
```
$endPoll[Channel ID;Message ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the poll message is in. If left empty, the current channel is used.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the message with the poll.

```admonish fail title="It's important!"
Only polls the bot sent itself can be ended. For any other message, the function returns an error that starts with:
`Could not end the poll. Only polls the bot sent can be ended`
```

## Example
Reply to a poll the bot sent with `!example`:
```
$nomention
$var[poll;$repliedMessageID]
$onlyPerms[managemessages;You need the Manage Messages permission to end polls.]
$onlyIf[$var[poll]!=;Reply to the poll you want to end.]
$endPoll[;$var[poll]]
The poll was ended. The results are posted below it.
```

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  embed:
    title: Pizza or pasta?
    description: |
      <i>Poll closed</i>
      🍕 Pizza
      🍝 Pasta
    footer:
      text: 0 votes • Poll closed
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  reply:
    user_id: 1009018156494368798
    author: BDFD Support
    bot: true
    content: "Pizza or pasta?"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    BDFD Support's poll <b>Pizza or pasta?</b> has closed.
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The poll was ended. The results are posted below it.
```

Discord's message about the closed poll and the bot's reply can arrive in either order.

If the replied message is a poll from another user, the command returns this error instead:

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$endPoll</code> at <code>5:21</code> returned an error: Could not end the poll. Only polls the bot sent can be ended: Cannot edit a message authored by another user
```

```admonish question title="What is this?"
How [`$repliedMessageID`](./repliedMessageID.md), [`$var[]`](./var.md), [`$onlyPerms[]`](./onlyPerms.md) and [`$onlyIf[]`](./onlyIf.md) work?
```

## Related Functions
- [`$newPoll[]`](./newPoll.md)
- [`$pollResult[]`](./pollResult.md)
- [`$pollVoters[]`](./pollVoters.md)
