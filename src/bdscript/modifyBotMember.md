# $modifyBotMember
Changes the bot's profile in one server: its nickname, avatar, banner and bio. Members of that server see this profile instead of the bot's global one. Other servers keep the global profile.

## Syntax
```
$modifyBotMember[Guild ID;(Nickname;Avatar URL;Banner URL;Bio)]
```

```admonish tip
You can use `!unchanged` as an argument to leave the setting as-is. Arguments you leave out at the end are also left as-is.
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to change the bot's profile in. Leave it empty to use the current server. The bot must be in that server.
- `Nickname` `(Type: String || Flag: Vacantable)`: The bot's nickname in that server, up to 32 characters. **Leaving it empty removes the nickname.**
- `Avatar URL` `(Type: URL || Flag: Vacantable)`: A link to the server avatar (PNG, JPEG, GIF or WebP, up to 10 MB). **Leaving it empty removes the server avatar**, so the global avatar shows again.
- `Banner URL` `(Type: URL || Flag: Vacantable)`: A link to the server profile banner (PNG, JPEG, GIF or WebP, up to 10 MB). **Leaving it empty removes the server banner.**
- `Bio` `(Type: String || Flag: Vacantable)`: The "About Me" text shown on the bot's profile in that server, up to 190 characters. **Leaving it empty removes the server bio.**

```admonish warning title="Empty Arguments"
An empty argument resets that part of the profile to the bot's global profile. To change a later field without touching an earlier one, use `!unchanged`:
- `$modifyBotMember[;!unchanged;;;New bio]` changes the bio, keeps the nickname, and removes the server avatar and banner.
- `$modifyBotMember[;!unchanged;!unchanged;!unchanged;New bio]` changes only the bio.
- `$modifyBotMember[;;;;]` resets the whole server profile.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `changenicknames` (only to change the nickname)

## Example
```
$nomention
$modifyBotMember[;Helper;https://cdn.discordapp.com/embed/avatars/1.png;!unchanged;Type !help to see what I can do.]
My profile in this server is updated.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: Helper
  avatar: https://cdn.discordapp.com/embed/avatars/1.png
  color: "#378afa"
  bot: true
  verified: true
  content: |
    My profile in this server is updated.
```

This sets the nickname, avatar and bio, and leaves the server banner as it was.

```admonish tip
This function only changes the bot's own profile. To change a member's nickname, see [`$changeUsername[]`](./changeUsername.md).
```
