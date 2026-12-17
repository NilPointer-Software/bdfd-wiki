# $unbanAll
<div class="functionTags">
  <span id="DangerousTag">Dangerous</span>
</div>

Unbans the users banned in the server and returns how many were unbanned.

## Syntax
```
$unbanAll[(Reason;Max)]
```

### Parameters
- `Reason` `(Type: String || Flag: Vacantable)`: The reason for the unbans, which will be saved in the audit log.
- `Max` `(Type: Integer || Flag: Vacantable)`: How many bans to remove at most, from 1 to 1000. Defaults to 200. If the server has more bans, run the function again to unban the rest.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

## Example
```
$nomention
$onlyPerms[ban;You need the Ban Members permission to use this command.]
Unbanned $unbanAll[Server amnesty] users.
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
    Unbanned 2 users.
```

```admonish danger
This lifts the server's bans (up to `Max` per call) and can't be undone. Always guard the command with [`$onlyPerms[]`](./onlyPerms.md) or [`$onlyAdmin`](./onlyAdmin.md), so only moderators can run it.
```

```admonish note
Discord has no bulk unban, so each user is unbanned with a separate request and large ban lists take a while. If an unban fails, the function stops there and returns an error that says how many users it already unbanned. Without the `ban` permission, it fails before unbanning anyone, with an error starting with `Could not retrieve the bans!`.

Only one [`$unbanAll[]`](./unbanAll.md) or [`$bulkUnban[]`](./bulkUnban.md) can run at a time for the bot. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another $unbanAll or $bulkUnban`. Calling them one after another in the same command works.
```

```admonish tip
Use [`$banCount`](./banCount.md) to see how many users are banned, and [`$bulkUnban[]`](./bulkUnban.md) to unban only some of them.
```
