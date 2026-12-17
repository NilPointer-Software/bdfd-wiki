# $pruneCount
Returns how many members of the current server a [prune](./prune.md) would kick: members who have been inactive for the given number of days and have no roles, or only the given roles. Nobody is kicked.

## Syntax
```
$pruneCount[Days;(Role ID;...)]
```

### Parameters
- `Days` `(Type: Integer || Flag: Required)`: How many days a member must have been inactive to be counted. From `1` to `30`.
- `Role ID` `(Type: Snowflake || Flag: Optional)`: Also count inactive members whose only roles are among the given roles. Members with any other role are not counted. Separate several roles with `;`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `kick`
- `manageserver`

## Example
```
$nomention
Members without roles inactive for 30 days: $pruneCount[30]
Also counting members with only the Server Booster role: $pruneCount[30;$roleID[Server Booster]]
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
    Members without roles inactive for 30 days: 0
    Also counting members with only the Server Booster role: 0
```

```admonish note
`$pruneCount[]` only works in the server the command runs in.
```

```admonish question title="What is this?"
How [`$roleID[]`](./roleID.md) works?
```

## Related Functions
- [`$prune[]`](./prune.md): kick these members.
