# $listVar
Returns the names of all variables created for this bot in the app.

## Syntax
```
$listVar[(Separator)]
```

### Parameters
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between variable names. Defaults to `, ` (a comma and a space).

## Example
In this example, the bot has three variables: `Money`, `Level` and `XP`.

```
$nomention
Default: $listVar[]
Custom: $listVar[/]
```

``` discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Default: Money, Level, XP
    Custom: Money/Level/XP
```

```admonish note
The brackets are required. Write `$listVar[]` for the default separator, because `$listVar` on its own returns an error.
```

```admonish info title="Read more"
For more information, read the [Variables Guide](../guides/introduction/variables.md).
```
