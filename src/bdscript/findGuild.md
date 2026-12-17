# $findGuild
Returns the ID of a server the bot is in, found by its ID, its name or an invite link to it.

## Syntax
```
$findGuild[Guild ID/Name/Invite link;(Fallback to current guild ID)]
```

### Parameters
- `Guild ID/Name/Invite link` `(Type: String || Flag: Emptiable)`: What to search for:
  - a server ID,
  - a server's full name (not case-sensitive),
  - an invite link, like `https://discord.gg/a1B2c3D` or `https://discord.com/invite/a1B2c3D`,
  - empty, which finds nothing: the function returns nothing, or the current server's ID when the second argument is `yes`.
- `Fallback to current guild ID` `(Type: Bool || Flag: Optional)`: When `yes` and no server is found, the function returns the current server's ID instead of nothing. Defaults to `no`.

```admonish note
The function only finds servers the bot is in. An invite to a server the bot isn't in, an invite code without the link, or a part of a name find nothing. When several of the bot's servers have the same name, it returns one of them.
```

## Example
```
$nomention
Server ID: $findGuild[$message]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example bdfd testing
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Server ID: 527512208385638410
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://discord.gg/a1B2c3D
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Server ID: 527512208385638410
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example unknown server
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Server ID:
```

With the fallback, a search that finds nothing returns the current server:

```
$nomention
Server: $serverName[$findGuild[$message;yes]]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example a server the bot is not in
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Server: BDFD Testing
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$serverName`](./serverName.md) work?
```
