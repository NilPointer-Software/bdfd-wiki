# $followUp
Sends a follow-up message for the current interaction right away, without waiting for the command to finish. Use it to send more than one message from a slash command, button, select menu or modal, or to mix hidden and public messages.

## Syntax
```
$followUp[Content;(Ephemeral;Return ID)]
```

### Parameters
- `Content` `(Type: String || Flag: Required)`: The text of the follow-up message.
- `Ephemeral` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, only the user who used the interaction can see the message. Defaults to `no`.
- `Return ID` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, the function returns the ID of the sent message, for use in [`$editFollowUp[]`](./editFollowUp.md) and [`$deleteFollowUp[]`](./deleteFollowUp.md). Defaults to `no`.

```admonish warning title="Limits"
- The content can be at most 2000 characters long and can't be empty.
- Follow-ups can be sent for 15 minutes after the interaction. After that, Discord refuses them.
```

```admonish warning title="Only in Interactions"
This function only works in [slash commands](../guides/general/interactions/slashCommands/aboutSlashCommands.md) and in [`$onInteraction`](../callbacks/onInteraction.md) and [`$onInteraction[]`](../callbacks/onInteractionComplex.md) commands. It can't be used in autocomplete commands, or in a command that responds with a [modal](./newModal.md).
```

## How It Works With the Normal Response
Discord needs a first response to an interaction before it accepts follow-ups. If the command hasn't answered yet:
- **Slash commands** (and modals opened from a slash command): the follow-up becomes the first reply, and the normal response of the command is sent after it as a new message.
- **Buttons and select menus** (and modals opened from a message): the interaction is [deferred](./defer.md) first, so the normal response still goes where it would have: buttons and select menus edit their message, and [`$responseMode[]`](./responseMode.md) can change that.

```admonish info
After [`$defer`](./defer.md) in a slash command, the first follow-up replaces the "thinking…" message and keeps its visibility: it is hidden only if [`$ephemeral`](./ephemeral.md) is above `$defer`, whatever `Ephemeral` says.
```

## Example
Code of a slash command called `example`:
```
$nomention
$followUp[Thanks! Your report was sent to the moderators.;yes]
$username sent a new report.
```

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  command:
    user_id: 390515191819010058
    author: Kuba
    color: "#E67E22"
    command: /example
  content: |
    Thanks! Your report was sent to the moderators.
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba sent a new report.
```

The hidden follow-up is the first reply, and the normal response is sent after it as a public message.

```admonish question title="What is this?"
How [`$username`](./username.md) works?
```

## Related Functions
- [`$editFollowUp[]`](./editFollowUp.md)
- [`$deleteFollowUp[]`](./deleteFollowUp.md)
- [`$defer`](./defer.md)
- [`$ephemeral`](./ephemeral.md)
