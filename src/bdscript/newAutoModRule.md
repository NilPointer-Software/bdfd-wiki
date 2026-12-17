# $newAutoModRule
Starts building a new [AutoMod](https://support.discord.com/hc/en-us/articles/4421269296535-AutoMod-FAQ) rule for the server. AutoMod is Discord's own filter: once the rule exists, Discord checks messages (or member profiles) by itself and acts on them, even while your bot is offline.

## Syntax
```
$newAutoModRule[Name;Trigger;(Mention limit;Raid protection)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The name of the rule, shown in Server Settings → AutoMod. At most 100 characters.
- `Trigger` `(Type: Enum || Flag: Required)`: What the rule looks for. See [Triggers](#triggers).
- `Mention limit` `(Type: Integer || Flag: Vacantable)`: For `mentionSpam` rules only. How many unique user and role mentions a message can have before the rule triggers, from `1` to `50`. Defaults to `20`.
- `Raid protection` `(Type: Bool || Flag: Vacantable)`: For `mentionSpam` rules only. If set to `yes`, Discord also detects mention raids automatically. Defaults to `no`.

### Permissions
Required permissions that the bot must have for [`$createAutoModRule[]`](./createAutoModRule.md) to create the rule:
- `manageserver`
- `moderatemembers` (only for rules with a `timeout` action)

## Building a Rule
A rule is built in steps, all in the same command:

1. `$newAutoModRule[]` starts the rule and picks its trigger.
2. [`$addAutoModKeyword[]`](./addAutoModKeyword.md) adds the words, regexes or presets the rule looks for. `keyword`, `keywordPreset` and `memberProfile` rules need at least one.
3. [`$addAutoModAction[]`](./addAutoModAction.md) adds what Discord does when the rule triggers: block the message, post an alert, time the member out. Every rule needs at least one action.
4. [`$autoModExempt[]`](./autoModExempt.md) (optional) lets some roles or channels ignore the rule.
5. [`$createAutoModRule[]`](./createAutoModRule.md) sends the rule to Discord.

Steps 2 to 4 can come in any order and can be repeated. Nothing is created until [`$createAutoModRule[]`](./createAutoModRule.md) runs, so if the command stops before it (for example because of an error), the server doesn't change. The rule being built only lives for that one run of the command.

To see the rules a server has, use [`$autoModRules[]`](./autoModRules.md). To remove one, use [`$deleteAutoModRule[]`](./deleteAutoModRule.md).

### Triggers
| Trigger | The rule triggers on | Needs |
| --- | --- | --- |
| `keyword` | Messages that contain one of your keywords or match one of your regexes. | At least one `keyword` or `regex` |
| `spam` | Messages Discord considers spam. | Nothing else |
| `keywordPreset` | Words from Discord's own lists: profanity, sexual content and slurs. | At least one `preset` |
| `mentionSpam` | Messages with more unique user and role mentions than the mention limit. | Nothing else |
| `memberProfile` | Member names and profiles that contain one of your keywords or match one of your regexes. Discord checks them when a member updates their profile. | At least one `keyword` or `regex` |

```admonish warning title="Limits"
- Discord allows up to 6 `keyword` rules per server, and 1 rule of each other trigger.
- Discord doesn't apply AutoMod to members with the `Administrator` or `Manage Server` permission.
```

```admonish fail title="It's important!"
- Starting a new rule with `$newAutoModRule[]` before the previous one was created throws the previous one away.
- After [`$createAutoModRule[]`](./createAutoModRule.md) succeeds, the rule is finished. To create another rule in the same command, start it with `$newAutoModRule[]` again.
- `Mention limit` and `Raid protection` can only be set for `mentionSpam` rules. Otherwise, the function returns an error.
- Not every server can use `memberProfile` rules yet. Where the feature isn't available, Discord refuses the rule with `Missing Access`.
```

## Examples
A rule that blocks Discord invite links and posts an alert in a `#mod-logs` channel:

```
$nomention
$newAutoModRule[No invite links;keyword]
$addAutoModKeyword[keyword;*discord.gg/*;*discord.com/invite/*]
$addAutoModAction[block;;;Invite links aren't allowed here.]
$addAutoModAction[alert;$channelID[mod-logs]]
$createAutoModRule[]
The AutoMod rule is ready! Invite links are now blocked and reported in <#$channelID[mod-logs]>.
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
    The AutoMod rule is ready! Invite links are now blocked and reported in <#mod-logs>.
```

A `mentionSpam` rule that allows at most 5 mentions per message, with raid protection on:

```
$nomention
$newAutoModRule[Mention spam;mentionSpam;5;yes]
$addAutoModAction[block;;;Please don't mention that many people at once.]
$addAutoModAction[timeout;;1h]
$createAutoModRule[]
Messages with more than 5 mentions are now blocked, and the author gets a 1 hour timeout.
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
    Messages with more than 5 mentions are now blocked, and the author gets a 1 hour timeout.
```

```admonish question title="What is this?"
- How [`$channelID[]`](./channelIDComplex.md) works?
- How [`$addAutoModKeyword[]`](./addAutoModKeyword.md) works?
- How [`$addAutoModAction[]`](./addAutoModAction.md) works?
- How [`$createAutoModRule[]`](./createAutoModRule.md) works?
```

## Related Functions
- [`$addAutoModKeyword[]`](./addAutoModKeyword.md)
- [`$addAutoModAction[]`](./addAutoModAction.md)
- [`$autoModExempt[]`](./autoModExempt.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
- [`$autoModRules[]`](./autoModRules.md)
- [`$deleteAutoModRule[]`](./deleteAutoModRule.md)
