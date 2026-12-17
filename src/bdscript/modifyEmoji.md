# $modifyEmoji
Renames a custom emoji of the current server, limits it to certain roles, or both.

## Syntax
```
$modifyEmoji[Emoji ID/Name;New name;(Role ID;...)]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`: The emoji to modify: its ID, its name, or the emoji itself (`<:name:ID>`).
- `New name` `(Type: String || Flag: Emptiable)`: The new name of the emoji, 2-32 characters long, made of letters, digits and underscores. Leave it empty to keep the current name.
- `Role ID` `(Type: String || Flag: Optional)`: A role allowed to use the emoji. Use semicolons `;` to separate multiple roles. Leave it out to keep the current roles, or use `none` as the only value to let everyone use the emoji again.

```admonish note title="Permissions"
The bot needs the **Manage Expressions** permission.
```

## Example
```
$nomention
$modifyEmoji[$message[1];$message[2]]
Renamed `$message[1]` to `$message[2]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example party_old party
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Renamed <code>party_old</code> to <code>party</code>.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

### Limiting an Emoji to Roles
Leave the new name empty and give the role IDs. Only members with one of these roles can use the emoji.
```
$nomention
$modifyEmoji[$message[1];;$message[2]]
Only members with the $roleName[$message[2]] role can use `$message[1]` now.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example party 1216863258708021248
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Only members with the VIP role can use <code>party</code> now.
```

To remove the limit, use `none`:
```
$nomention
$modifyEmoji[$message[1];;none]
Everyone can use `$message[1]` again.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example party
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Everyone can use <code>party</code> again.
```

```admonish question title="What is this?"
How [`$roleName[]`](./roleName.md) works?
```

```admonish warning
- `none` has to be the only role. Combining it with role IDs returns an error.
- A name that is too short, too long, or contains other characters (like spaces or `-`) returns an error, and the emoji is not changed.
```
