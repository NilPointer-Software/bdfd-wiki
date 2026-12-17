# $createAutoModRule
Creates the AutoMod rule built with [`$newAutoModRule[]`](./newAutoModRule.md), [`$addAutoModKeyword[]`](./addAutoModKeyword.md), [`$addAutoModAction[]`](./addAutoModAction.md) and [`$autoModExempt[]`](./autoModExempt.md). This is the last step: nothing changes in the server until this function runs.

See [Building a Rule](./newAutoModRule.md#building-a-rule) for how the AutoMod functions fit together.

## Syntax
```
$createAutoModRule[(Enabled;Return ID)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Vacantable)`: Whether the rule is turned on right away. Defaults to `yes`. A rule created with `no` can be turned on later in Server Settings → AutoMod.
- `Return ID` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, returns the ID of the new rule. Defaults to `no`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`
- `moderatemembers` (only for rules with a [`timeout`](./addAutoModAction.md) action)

```admonish warning title="Limit"
Discord allows up to 6 `keyword` rules per server, and 1 rule of each other trigger. When the server already has the maximum, Discord refuses the new rule and the function returns an error.
```

```admonish fail title="It's important!"
- Use [`$newAutoModRule[]`](./newAutoModRule.md) before this function. Otherwise it returns an error:
  ``Start a rule with `$newAutoModRule` first``
- Before sending the rule to Discord, the function checks that it is complete:
  - every rule needs at least one action from [`$addAutoModAction[]`](./addAutoModAction.md);
  - `keyword` and `memberProfile` rules need at least one keyword or regex, and `keywordPreset` rules at least one preset, from [`$addAutoModKeyword[]`](./addAutoModKeyword.md).
- After the rule is created, it is finished. Start the next rule with [`$newAutoModRule[]`](./newAutoModRule.md) again.
```

## Example
```
$nomention
$newAutoModRule[Bad words;keyword]
$addAutoModKeyword[keyword;badword;*worseword*]
$addAutoModAction[block]
Created the rule $createAutoModRule[no;yes]. It stays off until you turn it on in Server Settings.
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
    Created the rule 1582880061126746123. It stays off until you turn it on in Server Settings.
```

~~~admonish tip
Keep the returned ID, for example in a server variable, to delete the rule later with [`$deleteAutoModRule[]`](./deleteAutoModRule.md). [`$autoModRules[]`](./autoModRules.md) lists the IDs and names of all rules in the server.
~~~

```admonish question title="What is this?"
- How [`$newAutoModRule[]`](./newAutoModRule.md) works?
- How [`$addAutoModKeyword[]`](./addAutoModKeyword.md) works?
- How [`$addAutoModAction[]`](./addAutoModAction.md) works?
```

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$addAutoModKeyword[]`](./addAutoModKeyword.md)
- [`$addAutoModAction[]`](./addAutoModAction.md)
- [`$autoModExempt[]`](./autoModExempt.md)
- [`$autoModRules[]`](./autoModRules.md)
- [`$deleteAutoModRule[]`](./deleteAutoModRule.md)
