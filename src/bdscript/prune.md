# $prune
Kicks the members of the current server who have been inactive for the given number of days, the same as **Prune Members** in the server settings on Discord. By default, only members without any role are kicked. Returns how many members were kicked.

## Syntax
```
$prune[Days;(Role ID;...)]
```

### Parameters
- `Days` `(Type: Integer || Flag: Required)`: How many days a member must have been inactive to be kicked. From `1` to `30`.
- `Role ID` `(Type: Snowflake || Flag: Optional)`: Also kick inactive members whose only roles are among the given roles. Members with any other role are kept. Separate several roles with `;`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `kick`
- `manageserver`

```admonish danger
Kicked members are not banned, so they can join again with an invite, but the kick can't be undone. Check how many members would be kicked with [`$pruneCount[]`](./pruneCount.md) before you run `$prune[]`, and restrict the command to moderators with [`$onlyPerms[]`](./onlyPerms.md).
```

## Example
Shows how many members would be kicked, and kicks them when the moderator adds `confirm`:

```
$nomention
$onlyPerms[kick;manageserver;You need the Kick Members and Manage Server permissions to prune.]
$if[$message[2]==confirm]
Kicked $prune[$message[1]] members who were inactive for $message[1] days.
$else
$pruneCount[$message[1]] members have been inactive for $message[1] days. Run the command again with `confirm` at the end to kick them.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !prune 30
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    3 members have been inactive for 30 days. Run the command again with <code>confirm</code> at the end to kick them.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !prune 30 confirm
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kicked 3 members who were inactive for 30 days.
```

```admonish warning
In servers with 1,000 or more members, the kicked members aren't counted, so `$prune[]` returns nothing there. The members are still kicked.
```

```admonish note
`$prune[]` only works in the server the command runs in.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md), [`$if[]`](./if.md), [`$message[]`](./messageComplex.md) and [`$pruneCount[]`](./pruneCount.md) work?
```
