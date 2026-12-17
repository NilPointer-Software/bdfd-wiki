# $searchMembers
Returns the IDs of the members of the current server whose username or nickname starts with the given text.

The function only works in a server.

## Syntax
```
$searchMembers[Query;(Limit;Separator)]
```

### Parameters
- `Query` `(Type: String || Flag: Required)`: The text that the username or nickname has to start with. Upper and lower case don't matter.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many members to return at most, from `1` to `1000`. Defaults to `10`.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the IDs. Defaults to `, ` (a comma and a space). Spaces around the separator are kept.

```admonish note
The search only matches the start of a name: `rain` finds `rainbow_key`, but `bow` doesn't. When no member matches, the function returns nothing.
```

## Example
```
$nomention
$searchMembers[$message;5; | ]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example rain
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    390515191819010058 | 1001234567890123456 | 1009876543210987654
```

Mentioning the members found, with a message when nobody matches:

```
$nomention
$var[found;$searchMembers[$message;5;>, <@]]
$if[$var[found]==]
Nobody's name starts with "$message".
$else
Members: <@$var[found]>
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example rain
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Members: <@Kuba>, <@Rainy>, <@rainfall>
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example zzz
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Nobody's name starts with "zzz".
```

```admonish question title="What is this?"
How [`$message`](./message.md), [`$var[]`](./var.md) and [`$if`](./if.md) work?
```
