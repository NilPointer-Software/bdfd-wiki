# $addPollAnswer
Adds an answer to the poll created with [`$newPoll[]`](./newPoll.md). The answers appear in the order they are added.

## Syntax
```
$addPollAnswer[Text;(Emoji)]
```

### Parameters
- `Text` `(Type: String || Flag: Required)`: The text of the answer.
- `Emoji` `(Type: Emoji || Flag: Vacantable)`: The emoji shown next to the answer. It can be a Unicode emoji or a custom emoji the bot can use.

```admonish warning title="Limits"
- A poll can have at most 10 answers.
- The answer text can be at most 55 characters long and can't be empty.
```

```admonish fail title="It's important!"
Use [`$newPoll[]`](./newPoll.md) before this function. Otherwise it returns an error:
`Create the poll with $newPoll first`
```

## Example
```
$nomention
$newPoll[Pizza or pasta?]
$addPollAnswer[Pizza;🍕]
$addPollAnswer[Pasta;🍝]
$addPollAnswer[I'm not hungry]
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
  embed:
    title: Pizza or pasta?
    description: |
      <i>Select one answer</i>
      🍕 Pizza
      🍝 Pasta
      I'm not hungry
    footer:
      text: 0 votes • 24h left
```

The third answer has no emoji. The poll uses the default duration of 24 hours.

```admonish question title="What is this?"
How [`$newPoll[]`](./newPoll.md) works?
```

## Related Functions
- [`$newPoll[]`](./newPoll.md)
- [`$pollResult[]`](./pollResult.md)
- [`$endPoll[]`](./endPoll.md)
