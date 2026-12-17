# $bulkBan
Bans several users at once and returns how many of them were banned. The users don't have to be in the server, so you can also ban accounts that already left.

## Syntax
```
$bulkBan[Reason;Delete messages;User ID;...]
```

### Parameters
- `Reason` `(Type: String || Flag: Emptiable)`: The reason for the ban, which will be saved in the audit log.
- `Delete messages` `(Type: Duration || Flag: Emptiable)`: How much of each user's recent message history to delete, up to `7d` (for example `1h` or `2d`; a plain number is seconds). Leave it empty to keep their messages.
- `User ID` `(Type: Snowflake || Flag: Required)`: The users to ban, separated by `;`. Discord accepts up to 200 users per call. Duplicate IDs are counted once.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`
- `manageserver`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[ban;You need the Ban Members permission.]
Banned $bulkBan[Raid cleanup;1h;$message[1];$message[2]] users.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1010101010101010101 1020202020202020202
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Banned 2 users.
```

```admonish warning
Users who are already banned, or whose highest role is at or above the bot's, aren't banned and aren't counted. If none of the users could be banned, the function returns an error instead of `0`.
```

```admonish tip
Use [`$bulkUnban[]`](./bulkUnban.md) to unban several users at once, and [`$listBans`](./listBans.md) to see who is banned.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$message[]`](./messageComplex.md) work?
```
