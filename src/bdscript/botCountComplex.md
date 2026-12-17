# $botCount[]
Returns how many bots are in a server.

## Syntax
```
$botCount[Guild ID]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to count the bots in. Leave it empty to use the current server. The bot must be in that server.

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
```
$nomention
Bots in that server: $botCount[$message]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 527512208385638410
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Bots in that server: 11
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
