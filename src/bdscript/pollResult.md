# $pollResult
Returns data about a poll: the votes of an answer, the answer text, the winning answers, the total number of votes and more.

## Syntax
```
$pollResult[Channel ID;Message ID;Answer index;(Type)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the poll message is in. If left empty, the current channel is used.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the message with the poll.
- `Answer index` `(Type: Integer || Flag: Emptiable)`: The position of the answer, `1` being the first answer. Needed for `count` and `text`; the other types ignore it, so it can be left empty.
- `Type` `(Type: Enum || Flag: Optional)`: What to return. Defaults to `count`. Accepted values:
  - `count` - The number of votes for the answer.
  - `text` - The text of the answer.
  - `winner` - The indexes of the answers with the most votes, separated by `, ` when there is a tie. Returns nothing if nobody voted.
  - `total` - The number of votes for all answers together.
  - `isFinalized` - `true` once Discord has counted the final results of an ended poll, `false` otherwise.
  - `question` - The question of the poll.
  - `answerCount` - The number of answers the poll has.
  - `expiresAt` - The Unix timestamp (in seconds) of when the poll ends, or when it ended if it was ended early.

```admonish info
While a poll is open, Discord's vote counts may lag a little behind the real votes. They are exact once the poll has ended and `isFinalized` returns `true`, which can take a few seconds after the poll ends.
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
**$pollResult[;$var[poll];;question]**
$pollResult[;$var[poll];1;text]: $pollResult[;$var[poll];1] votes
$pollResult[;$var[poll];2;text]: $pollResult[;$var[poll];2] votes
Total votes: $pollResult[;$var[poll];;total]
Most votes: $pollResult[;$var[poll];;winner]
Ended: $pollResult[;$var[poll];;isFinalized]
Ends <t:$pollResult[;$var[poll];;expiresAt]:R>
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
    <b>Pizza or pasta?</b>
    Pizza: 0 votes
    Pasta: 0 votes
    Total votes: 0
    Most votes:
    Ended: false
    Ends in 24 hours
```

Nobody has voted yet, so the counts are `0` and `winner` returns nothing. `isFinalized` stays `false` until the poll has ended.

```admonish question title="What is this?"
How [`$repliedMessageID`](./repliedMessageID.md), [`$var[]`](./var.md) and [`$onlyIf[]`](./onlyIf.md) work?
```

## Related Functions
- [`$pollVoters[]`](./pollVoters.md)
- [`$newPoll[]`](./newPoll.md)
- [`$endPoll[]`](./endPoll.md)
