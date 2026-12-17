# $auditLog
Returns the ID of the latest entry in the current server's [audit log](https://support.discord.com/hc/en-us/articles/360032800211-Audit-Logs-Overview), whatever the action was.

## Syntax
```
$auditLog
```

## Example
Right after a moderator deleted a role:

```
$nomention
Latest audit log entry: $auditLog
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
    Latest audit log entry: 1582879650823143455
```

```admonish info
Returns nothing when the audit log is empty. Discord keeps audit log entries for 45 days.
To filter by action or by the user who did it, or to get data other than the ID (who did it, the target, the reason, ...), use [`$auditLog[]`](./auditLogComplex.md).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `viewauditlog`

## Related Functions
- [`$auditLog[]`](./auditLogComplex.md)
