# $listBots
Returns the IDs of the bots in the current server, separated by `, `.

## Syntax
```
$listBots
```

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
```
$nomention
Bot IDs: $listBots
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
    Bot IDs: 404365332912930827, 527511835956477953, 538087340082593808, 1009018156494368798
```

```admonish note
The IDs are sorted from the oldest account to the newest. The bot running the command is included.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

## Related Functions
- [`$listBots[]`](./listBotsComplex.md): choose the server, the separator, and whether to return IDs, mentions or usernames.
- [`$botCount`](./botCount.md): how many bots are in the server.
