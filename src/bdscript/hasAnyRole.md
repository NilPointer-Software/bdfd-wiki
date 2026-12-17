# $hasAnyRole
Returns whether a user has at least one of the given roles.

```admonish info
`true` means the user has one or more of the roles, `false` means they have none of them. The function also returns `false` if the user isn't in the server.
```

## Syntax
```
$hasAnyRole[Guild ID;User ID;Role ID;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to check in. Leave it empty to use the current server. The bot must be in that server.
- `User ID` `(Type: Snowflake || Flag: Required)`: The user to check.
- `Role ID` `(Type: Snowflake || Flag: Required)`: The roles to check for. You can give as many as you need, separated by `;`.

```admonish note
Every member has the server's default role, whose ID is the server ID, so including that role always makes the function return `true` for a member of the server.
```

## Example
```
$nomention
$if[$hasAnyRole[;$authorID;$roleID[Moderator];$roleID[Helper]]==true]
You can use the staff commands.
$else
Only Moderators and Helpers can use this command.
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
    Only Moderators and Helpers can use this command.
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
    You can use the staff commands.
```

In the example above, Kuba had neither role the first time, and was given the Helper role before the second.

```admonish question title="What is this?"
How [`$authorID`](./authorID.md), [`$roleID[]`](./roleID.md) and [`$if`](./if.md) work?
```

```admonish tip
To check that the user has every one of the roles instead, use [`$hasAllRoles[]`](./hasAllRoles.md). For a single role, use [`$hasRole[]`](./hasRole.md).
```
