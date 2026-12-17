# $deleteAutoModRule
Deletes one of the server's [AutoMod](https://support.discord.com/hc/en-us/articles/4421269296535-AutoMod-FAQ) rules, found by its ID or its exact name.

## Syntax
```
$deleteAutoModRule[Rule ID/Name]
```

### Parameters
- `Rule ID/Name` `(Type: String || Flag: Required)`: The ID of the rule, or its name. Names are case-sensitive and must match the whole name.

## Example
Deleting a rule by the name given after the command:

```
$nomention
$deleteAutoModRule[$message]
Deleted the AutoMod rule `$message`.
Rules left: $autoModRules[;name]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example No invite links
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Deleted the AutoMod rule <code>No invite links</code>.
    Rules left: Caps lock spam
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$autoModRules[]`](./autoModRules.md) work?
```

```admonish fail title="It's important!"
- If no rule has that ID or name, the function returns an error.
- Several rules can have the same name. In that case the function doesn't guess: it returns an error, and you need to use the rule's ID instead. [`$autoModRules[]`](./autoModRules.md) lists the IDs and names of all rules.
- The function can delete any AutoMod rule in the server, including ones made in Server Settings or by other bots. Deleting a rule can't be undone.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

~~~admonish tip
To get the ID of a rule when you create it, use `$createAutoModRule[;yes]`. See [`$createAutoModRule[]`](./createAutoModRule.md).
~~~

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
- [`$autoModRules[]`](./autoModRules.md)
