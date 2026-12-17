# $slashCommandDescription
Returns the description of one of the bot's slash commands, or of one of its subcommands.

## Syntax
```
$slashCommandDescription[Name;(Subcommand)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The command's name, such as `help`. It can include the subcommand, such as `mod ban` or `mod warn add`. A leading `/` is ignored, and so is letter case.
- `Subcommand` `(Type: String || Flag: Vacantable)`: The subcommand, such as `ban`, or the subcommand group and the subcommand, such as `warn add`. Leave it empty to get the description of the command itself.

The function looks through the bot's global commands and the guild-only ones registered in the current server with [`$registerGuildCommands`](./registerGuildCommands.md). Context menu commands can be found by their name too, but Discord doesn't give them a description, so the function returns nothing for them.

## Example
```
$nomention
/help: $slashCommandDescription[help]
/mod ban: $slashCommandDescription[mod ban]
/mod warn add: $slashCommandDescription[mod;warn add]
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
    /help: Shows what the bot can do
    /mod ban: Bans a member
    /mod warn add: Gives a member a warning
```

```admonish failure title="Errors"
The function returns an error when the bot has no command with that name, or the command has no such subcommand:
- `$slashCommandDescription[ping]` returns: Slash command `ping` not found
- `$slashCommandDescription[mod mute]` returns: Slash command `/mod` has no subcommand `mute`
```

## Related Functions
- [`$listSlashCommands[]`](./listSlashCommandsComplex.md): the bot's slash commands, with or without their subcommands.
- [`$slashID[]`](./slashIDComplex.md): the ID of a slash command.
