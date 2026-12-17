# $botCount
Returns how many bots are in the current server.

## Syntax
```
$botCount
```

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
```
$nomention
This server has $botCount bots and $sub[$membersCount;$botCount] humans.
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
    This server has 11 bots and 3 humans.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish question title="What is this?"
How [`$sub`](./sub.md) and [`$membersCount`](./membersCount.md) work?
```
