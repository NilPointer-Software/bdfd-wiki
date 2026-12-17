# $banCount
Returns how many users are banned in the current server.

## Syntax
```
$banCount
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

## Example
```
$nomention
This server has $banCount bans.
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
    This server has 2 bans.
```

```admonish warning
The function counts up to 10,000 bans. In servers with more, it returns `10000`.
```

```admonish tip
Use [`$listBans`](./listBans.md) to see who is banned.
```
