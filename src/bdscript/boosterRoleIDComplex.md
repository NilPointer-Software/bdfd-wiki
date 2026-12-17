# $boosterRoleID[]
Returns the ID of a server's Booster role, the role Discord gives to members who boost the server.

## Syntax
```
$boosterRoleID[Guild ID]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to get the Booster role of. Leave it empty to use the current server. The bot must be in that server.

```admonish note
Discord creates the Booster role when the server is boosted for the first time. If the server has never been boosted, the function returns nothing. The role stays when boosts run out, so a server at boost level 0 can still have one.
```

## Example
```
$nomention
Booster role: $boosterRoleID[$message]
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
    Booster role: 1328018437246681129
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
