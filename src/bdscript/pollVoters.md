# $pollVoters
Returns the IDs of the users who voted for an answer of a poll.

## Syntax
```
$pollVoters[Channel ID;Message ID;Answer index;(Separator;Limit)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the poll message is in. If left empty, the current channel is used.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the message with the poll.
- `Answer index` `(Type: Integer || Flag: Required)`: The position of the answer, `1` being the first answer.
- `Separator` `(Type: String || Flag: Vacantable)`: The text placed between the IDs. Defaults to `, `.
- `Limit` `(Type: Integer || Flag: Vacantable)`: The maximum number of IDs to return, from `1` to `1000`. Defaults to `100`.

```admonish info
Returns nothing if nobody voted for the answer. Use [`$pollResult[]`](./pollResult.md) to get the number of votes instead of the list.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessages`
- `readmessagehistory`

The bot also needs the [`Message Content Intent`](../guides/introduction/gatewayIntents.md#message-content-intent) to read polls posted by other users. Without it, Discord hides the poll and the function returns an error. Polls the bot posted itself work without it.

## Example
Reply to a poll with `!example`:
```
$nomention
$var[poll;$repliedMessageID]
$onlyIf[$var[poll]!=;Reply to a poll with this command.]
$var[voters;$pollVoters[;$var[poll];1;>, <@]]
$if[$var[voters]==]
Nobody voted for $pollResult[;$var[poll];1;text] yet.
$else
Voted for $pollResult[;$var[poll];1;text]: <@$var[voters]>
$endif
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
      <i>Select one answer</i>
      🍕 Pizza
      🍝 Pasta
    footer:
      text: 0 votes • 24h left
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
    Nobody voted for Pizza yet.
```

With votes, the reply mentions everyone who voted for the first answer, for example:

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Voted for Pizza: <@Kuba>, <@Spen>
```

The separator `>, <@` closes one mention and opens the next, so the list of IDs becomes a list of mentions.

```admonish question title="What is this?"
How [`$repliedMessageID`](./repliedMessageID.md), [`$var[]`](./var.md), [`$onlyIf[]`](./onlyIf.md), [`$if[]`](./if.md) and [`$pollResult[]`](./pollResult.md) work?
```

## Related Functions
- [`$pollResult[]`](./pollResult.md)
- [`$newPoll[]`](./newPoll.md)
- [`$endPoll[]`](./endPoll.md)
