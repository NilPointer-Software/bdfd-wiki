# $hasAllRoles
Returns whether a user has every one of the given roles.

```admonish info
`true` means the user has all the roles, `false` means at least one is missing. The function also returns `false` if the user isn't in the server.
```

## Syntax
```
$hasAllRoles[Guild ID;User ID;Role ID;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to check in. Leave it empty to use the current server. The bot must be in that server.
- `User ID` `(Type: Snowflake || Flag: Required)`: The user to check.
- `Role ID` `(Type: Snowflake || Flag: Required)`: The roles to check for. You can give as many as you need, separated by `;`.

```admonish note
Every member has the server's default role, whose ID is the server ID, so that role always counts as one a member of the server has.
```

## Example
```
$nomention
$if[$hasAllRoles[;$authorID;$roleID[Verified];$roleID[Member]]==true]
Welcome to the members area!
$else
You need both the Verified and Member roles.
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
    You need both the Verified and Member roles.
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
    Welcome to the members area!
```

In the example above, Kuba only had the Verified role the first time, and was given the Member role before the second.

```admonish question title="What is this?"
How [`$authorID`](./authorID.md), [`$roleID[]`](./roleID.md) and [`$if`](./if.md) work?
```

```admonish tip
To check for at least one of the roles instead, use [`$hasAnyRole[]`](./hasAnyRole.md). For a single role, use [`$hasRole[]`](./hasRole.md).
```
