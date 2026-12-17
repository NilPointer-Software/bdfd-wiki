# $bulkUnban
Unbans several users at once and returns how many of them were unbanned. Users who aren't banned are skipped.

## Syntax
```
$bulkUnban[Reason;User ID;...]
```

### Parameters
- `Reason` `(Type: String || Flag: Emptiable)`: The reason for the unban, which will be saved in the audit log.
- `User ID` `(Type: Snowflake || Flag: Required)`: The users to unban, separated by `;`. Duplicate IDs are counted once.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[ban;You need the Ban Members permission.]
Unbanned $bulkUnban[Appeal accepted;1010101010101010101;1020202020202020202;1030303030303030303] users.
```

In this example, only the first two users were banned:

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
    Unbanned 2 users.
```

```admonish note
Discord has no bulk unban, so each user is unbanned with a separate request and long lists take a while. If an unban fails for any reason other than the user not being banned, for example a missing permission, the function stops there and returns an error that says how many users it already unbanned.

Only one [`$unbanAll[]`](./unbanAll.md) or [`$bulkUnban[]`](./bulkUnban.md) can run at a time for the bot. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another $unbanAll or $bulkUnban`. Calling them one after another in the same command works.
```

```admonish tip
Use [`$unbanAll[]`](./unbanAll.md) to unban everyone, and [`$bulkBan[]`](./bulkBan.md) to ban several users at once.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) works?
```
