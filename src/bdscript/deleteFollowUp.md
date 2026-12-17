# $deleteFollowUp
Deletes a follow-up message sent with [`$followUp[]`](./followUp.md) for the current interaction.

## Syntax
```
$deleteFollowUp[Message ID]
```

### Parameters
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the follow-up message, returned by [`$followUp[]`](./followUp.md) when its `Return ID` is set to `yes`.

```admonish warning title="Limit"
Discord only accepts this for 15 minutes after the interaction.
```

```admonish warning title="Only in Interactions"
This function only works in [slash commands](../guides/general/interactions/slashCommands/aboutSlashCommands.md) and in [`$onInteraction`](../callbacks/onInteraction.md) and [`$onInteraction[]`](../callbacks/onInteractionComplex.md) commands, and only on follow-ups of the same interaction. It can't be used in autocomplete commands.
```

## Example
Code of a slash command called `example`:
```
$nomention
$var[id;$followUp[Loading your profile...;;yes]]
$deleteFollowUp[$var[id]]
**$username**'s profile
Server: $serverName[$guildID]
```

The "Loading your profile..." message is sent and deleted, and only the profile stays:

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    <b>Kuba</b>'s profile
    Server: BDFD Support
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$followUp[]`](./followUp.md), [`$username`](./username.md), [`$serverName[]`](./serverName.md) and [`$guildID`](./guildID.md) work?
```

## Related Functions
- [`$followUp[]`](./followUp.md)
- [`$editFollowUp[]`](./editFollowUp.md)
