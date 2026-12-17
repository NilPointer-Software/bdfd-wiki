# $boosterRoleID
Returns the ID of the current server's Booster role, the role Discord gives to members who boost the server.

## Syntax
```
$boosterRoleID
```

```admonish note
Discord creates the Booster role when the server is boosted for the first time. If the server has never been boosted, the function returns nothing. The role stays when boosts run out, so a server at boost level 0 can still have one.
```

## Example
```
$nomention
$if[$boosterRoleID==]
This server has never been boosted.
$else
Boosters get the $roleName[$boosterRoleID] role ($boosterRoleID).
$endif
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
    Boosters get the Server Booster role (1328018437246681129).
```

```admonish question title="What is this?"
How [`$if`](./if.md) and [`$roleName`](./roleName.md) work?
```
