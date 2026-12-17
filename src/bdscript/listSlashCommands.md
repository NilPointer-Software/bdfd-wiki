# $listSlashCommands
Returns the names of the bot's slash commands, sorted alphabetically and separated by `, `.

## Syntax
```
$listSlashCommands
```

The list has the bot's global slash commands and the guild-only ones registered in the current server with [`$registerGuildCommands`](./registerGuildCommands.md). Each command is listed once by its name, without its subcommands. Context menu commands (right-click "Apps" commands) aren't listed.

## Example
```
$nomention
Slash commands: $listSlashCommands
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
    Slash commands: help, mod
```

```admonish note
The function lists every slash command of the bot. It doesn't check whether the user running the command can use them.
```

## Related Functions
- [`$listSlashCommands[]`](./listSlashCommandsComplex.md): choose the separator, list every subcommand, return clickable mentions or list context menu commands.
- [`$slashCommandDescription[]`](./slashCommandDescription.md): the description of a slash command.
- [`$slashCommandsCount`](./slashCommandsCount.md): how many global slash commands the bot has.
