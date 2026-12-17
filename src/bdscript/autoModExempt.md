# $autoModExempt
Exempts roles or channels from the AutoMod rule started with [`$newAutoModRule[]`](./newAutoModRule.md). Members with an exempt role, and messages sent in an exempt channel, are ignored by the rule.

See [Building a Rule](./newAutoModRule.md#building-a-rule) for how the AutoMod functions fit together.

## Syntax
```
$autoModExempt[Role/Channel ID;...]
```

### Parameters
- `Role/Channel ID` `(Type: Snowflake || Flag: Required)`: The ID of a role or channel in the server. Separate several IDs with `;`. Roles and channels can be mixed, and the function finds out which is which.

```admonish warning title="Limits"
A rule can exempt up to 20 roles and 50 channels.
```

```admonish fail title="It's important!"
- Use [`$newAutoModRule[]`](./newAutoModRule.md) before this function. Otherwise it returns an error:
  ``Start a rule with `$newAutoModRule` first``
- Every ID must be a role or channel of the current server. Otherwise, the function returns an error.
- Members with the `Administrator` or `Manage Server` permission are always exempt, so you don't need to add their roles.
```

## Example
```
$nomention
$newAutoModRule[No links;keyword]
$addAutoModKeyword[keyword;*http://*;*https://*]
$addAutoModAction[block;;;Only moderators can post links here.]
$autoModExempt[$roleID[Moderators];$channelID[mod-logs]]
$createAutoModRule[]
Links are now blocked everywhere except <#$channelID[mod-logs]>, and members with the Moderators role can always post them.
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
    Links are now blocked everywhere except <#mod-logs>, and members with the Moderators role can always post them.
```

```admonish question title="What is this?"
- How [`$newAutoModRule[]`](./newAutoModRule.md) works?
- How [`$roleID[]`](./roleID.md) works?
- How [`$channelID[]`](./channelIDComplex.md) works?
- How [`$createAutoModRule[]`](./createAutoModRule.md) works?
```

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$addAutoModKeyword[]`](./addAutoModKeyword.md)
- [`$addAutoModAction[]`](./addAutoModAction.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
