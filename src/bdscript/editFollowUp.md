# $editFollowUp
Edits the text of a follow-up message sent with [`$followUp[]`](./followUp.md) for the current interaction.

## Syntax
```
$editFollowUp[Message ID;Content]
```

### Parameters
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the follow-up message, returned by [`$followUp[]`](./followUp.md) when its `Return ID` is set to `yes`.
- `Content` `(Type: String || Flag: Required)`: The new text of the message.

```admonish warning title="Limits"
- The content can be at most 2000 characters long and can't be empty.
- Discord only accepts edits for 15 minutes after the interaction.
```

```admonish warning title="Only in Interactions"
This function only works in [slash commands](../guides/general/interactions/slashCommands/aboutSlashCommands.md) and in [`$onInteraction`](../callbacks/onInteraction.md) and [`$onInteraction[]`](../callbacks/onInteractionComplex.md) commands, and only on follow-ups of the same interaction. It can't be used in autocomplete commands.
```

## Example
Code of a slash command called `example`:
```
$nomention
$var[id;$followUp[Rolling the dice...;;yes]]
$editFollowUp[$var[id];You rolled a **$randomText[1;2;3;4;5;6]**!]
```

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  edited: true
  command:
    user_id: 390515191819010058
    author: Kuba
    color: "#E67E22"
    command: /example
  content: |
    You rolled a <b>5</b>!
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$followUp[]`](./followUp.md) and [`$randomText[]`](./randomText.md) work?
```

## Related Functions
- [`$followUp[]`](./followUp.md)
- [`$deleteFollowUp[]`](./deleteFollowUp.md)
