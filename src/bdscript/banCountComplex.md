# $banCount[]
Returns how many users are banned in a server.

## Syntax
```
$banCount[Guild ID]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to count the bans in. Leave it empty to use the current server. The bot must be in that server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

## Example
```
$nomention
Bans in that server: $banCount[$message]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 566363823137882154
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Bans in that server: 2
```

```admonish warning
The function counts up to 10,000 bans. In servers with more, it returns `10000`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
