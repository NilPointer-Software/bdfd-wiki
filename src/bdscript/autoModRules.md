# $autoModRules
Lists the [AutoMod](https://support.discord.com/hc/en-us/articles/4421269296535-AutoMod-FAQ) rules of the current server: their IDs, names, triggers, or whether they are turned on. The rules come in the same order for every property, so the first name belongs to the first ID.

## Syntax
```
$autoModRules[Separator;(Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The text between the values. Defaults to `, ` when left empty.
- `Property` `(Type: Enum || Flag: Optional)`: What to return for each rule. Defaults to `id`.
  - `id`: the rule's ID.
  - `name`: the rule's name.
  - `trigger`: what the rule looks for: `keyword`, `spam`, `keywordPreset`, `mentionSpam` or `memberProfile`. See [Triggers](./newAutoModRule.md#triggers).
  - `enabled`: `true` if the rule is turned on, `false` if it is off.

```admonish info
Lists every AutoMod rule of the server, including ones made in Server Settings → AutoMod or by other bots. Returns nothing when the server has none.
```

## Example
Listing the rules of a server that has two of them, one turned off:

```
$nomention
Names: $autoModRules[;name]
Triggers: $autoModRules[;trigger]
Enabled: $autoModRules[;enabled]
IDs: $autoModRules[]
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
    Names: No invite links, Caps lock spam
    Triggers: keyword, keyword
    Enabled: true, false
    IDs: 1582878159982956748, 1582878163011248218
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

~~~admonish tip
To create a rule, see [Building a Rule](./newAutoModRule.md#building-a-rule). To remove one, pass its ID or name to [`$deleteAutoModRule[]`](./deleteAutoModRule.md).
~~~

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
- [`$deleteAutoModRule[]`](./deleteAutoModRule.md)
