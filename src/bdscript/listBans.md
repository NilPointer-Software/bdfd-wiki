# $listBans
Returns the IDs of the users banned in the current server, separated by `, `.

## Syntax
```
$listBans
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

## Example
```
$nomention
Banned users: $listBans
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
    Banned users: 1010101010101010101, 1020202020202020202
```

```admonish note
The IDs are sorted from the oldest account to the newest. The function returns nothing when no one is banned.
```

```admonish warning
The function works in servers with fewer than 10,000 bans. In bigger servers it returns an error.
```

```admonish tip
Use [`$listBans[]`](./listBansComplex.md) to change the separator, list another server or get mentions or usernames instead of IDs.
```
