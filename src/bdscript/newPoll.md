# $newPoll
Turns the response of the command into a Discord poll. Add the answers with [`$addPollAnswer[]`](./addPollAnswer.md). The poll is sent together with the rest of the response, so the message can also have text.

## Syntax
```
$newPoll[Question;(Duration hours;Allow multiple answers)]
```

### Parameters
- `Question` `(Type: String || Flag: Required)`: The question of the poll.
- `Duration hours` `(Type: Integer || Flag: Vacantable)`: How many hours the poll stays open, from `1` to `768` (32 days). Defaults to `24`.
- `Allow multiple answers` `(Type: Bool || Flag: Optional)`: If set to `yes`, people can pick more than one answer. Defaults to `no`.

```admonish warning title="Limits"
- The question can be at most 300 characters long.
- A poll needs at least one answer and can have at most 10. Without any [`$addPollAnswer[]`](./addPollAnswer.md), the command returns an error.
- A response can only have one poll.
```

```admonish fail title="It's important!"
- A poll can't be combined with Components V2 functions such as [`$addTextDisplay[]`](./addTextDisplay.md) or [`$addContainer[]`](./addContainer.md). The command returns an error instead.
- A button or select menu response that updates the clicked message can't add a poll to it. Use [`$responseMode[reply]`](./responseMode.md) to send the poll as a new message.
- Discord doesn't allow editing a poll after it is sent. You can end it early with [`$endPoll[]`](./endPoll.md).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `sendpolls`

## Example
```
$nomention
$newPoll[What should we play tonight?;12;yes]
$addPollAnswer[Minecraft;⛏️]
$addPollAnswer[Among Us;🚀]
$addPollAnswer[Chess;♟️]
Game night starts at 8 PM, vote below!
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
    Game night starts at 8 PM, vote below!
  embed:
    title: What should we play tonight?
    description: |
      <i>Select one or more answers</i>
      ⛏️ Minecraft
      🚀 Among Us
      ♟️ Chess
    footer:
      text: 0 votes • 12h left
```

The poll stays open for 12 hours, and people can vote for more than one game.

```admonish question title="What is this?"
How [`$addPollAnswer[]`](./addPollAnswer.md) works?
```

## Related Functions
- [`$addPollAnswer[]`](./addPollAnswer.md)
- [`$pollResult[]`](./pollResult.md)
- [`$pollVoters[]`](./pollVoters.md)
- [`$endPoll[]`](./endPoll.md)
