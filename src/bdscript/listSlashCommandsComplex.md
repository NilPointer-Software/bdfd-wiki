# $listSlashCommands[]
Returns the bot's slash commands, sorted alphabetically and separated by the separator you choose. It can list every subcommand, return clickable command mentions, or list context menu commands.

## Syntax
```
$listSlashCommands[(Separator;Return;Type)]
```

### Parameters
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the commands. Defaults to `, `. At most 100 characters.
- `Return` `(Type: Enum || Flag: Vacantable)`: What to return for each command. Defaults to `name`.
  - `name` - The command's name, such as `mod`.
  - `full` - Every command a user can run, with its subcommands, such as `mod ban` and `mod warn add`. A command with subcommands is replaced by its subcommands.
  - `mention` - The same list as `full`, as clickable command mentions, such as `</mod ban:1234567890123456789>`. Guild-only commands, and global commands that aren't registered on Discord yet, are returned as plain text, such as `/mod ban`.
- `Type` `(Type: Enum || Flag: Vacantable)`: Which commands to list. Defaults to `chat`.
  - `chat` - Slash commands.
  - `user` - User context menu commands (right-click a user, then "Apps").
  - `message` - Message context menu commands (right-click a message, then "Apps").
  - `all` - Every kind.

The list has the bot's global commands and the guild-only ones registered in the current server with [`$registerGuildCommands`](./registerGuildCommands.md). Context menu commands are always returned by their name.

## Example
```
$nomention
Every command you can run:
$listSlashCommands[
;full]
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
    Every command you can run:
    help
    mod ban
    mod kick
    mod warn add
    mod warn clear
```

Here, `/mod` has the subcommands `ban` and `kick`, and the subcommand group `warn` with `add` and `clear`.

### Context Menu Commands
```
$nomention
$listSlashCommands[ | ;name;all]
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
    help | mod | Report message | User info
```

`Report message` is a message context menu command and `User info` is a user context menu command.

```admonish note
The function lists every command of the bot. It doesn't check whether the user running the command can use them.
```

## Related Functions
- [`$listSlashCommands`](./listSlashCommands.md): the names of the bot's slash commands, separated by `, `.
- [`$slashCommandDescription[]`](./slashCommandDescription.md): the description of a slash command or subcommand.
- [`$slashID[]`](./slashIDComplex.md): the ID of a slash command.
