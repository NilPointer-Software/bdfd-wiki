# $addAutoModAction
Adds an action to the AutoMod rule started with [`$newAutoModRule[]`](./newAutoModRule.md). The action is what Discord does when the rule triggers. A rule needs at least one action and can have several, for example blocking the message and posting an alert.

See [Building a Rule](./newAutoModRule.md#building-a-rule) for how the AutoMod functions fit together.

## Syntax
```
$addAutoModAction[Type;(Channel ID;Timeout;Custom message)]
```

### Parameters
- `Type` `(Type: Enum || Flag: Required)`: The action. See the table below.
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: Required for `alert` actions, and only used by them. The channel Discord posts the alert in.
- `Timeout` `(Type: Duration || Flag: Vacantable)`: Required for `timeout` actions, and only used by them. How long the member is timed out, for example `10m` or `1h`. A number without a unit means seconds.
- `Custom message` `(Type: String || Flag: Vacantable)`: For `block` only. The text Discord shows the member when their message is blocked. At most 150 characters. Without it, the member sees Discord's default text.

| Type | What Discord does | Rule triggers |
| --- | --- | --- |
| `block` | Blocks the message, so it is never sent. | All except `memberProfile` |
| `alert` | Posts an alert with the member and the flagged content in the given channel. | All |
| `timeout` | Times the member out, from 1 second to 28 days. | `keyword`, `mentionSpam` |
| `blockInteraction` | Stops the member from using text, voice and other interactions in the server until they change their profile. | `memberProfile` |

### Permissions
Required permissions that the bot must have for [`$createAutoModRule[]`](./createAutoModRule.md) to create the rule:
- `manageserver`
- `moderatemembers` (only for `timeout` actions)

```admonish warning title="Limits"
The timeout can be at most 28 days, and the custom message at most 150 characters.
```

```admonish fail title="It's important!"
- Use [`$newAutoModRule[]`](./newAutoModRule.md) before this function. Otherwise it returns an error:
  ``Start a rule with `$newAutoModRule` first``
- Each optional argument belongs to one type only. For example, giving a channel ID to a `block` action returns an error.
- An action that doesn't fit the rule's trigger (see the table) returns an error.
```

## Example
```
$nomention
$newAutoModRule[Scam filter;keyword]
$addAutoModKeyword[keyword;free nitro;*steamcommunnity*]
$addAutoModAction[block;;;This message looks like a scam.]
$addAutoModAction[alert;$channelID[mod-logs]]
$addAutoModAction[timeout;;10m]
$createAutoModRule[]
Scam messages are now blocked and reported in <#$channelID[mod-logs]>, and their authors get a 10 minute timeout.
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
    Scam messages are now blocked and reported in <#mod-logs>, and their authors get a 10 minute timeout.
```

```admonish question title="What is this?"
- How [`$newAutoModRule[]`](./newAutoModRule.md) works?
- How [`$addAutoModKeyword[]`](./addAutoModKeyword.md) works?
- How [`$channelID[]`](./channelIDComplex.md) works?
- How [`$createAutoModRule[]`](./createAutoModRule.md) works?
```

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$addAutoModKeyword[]`](./addAutoModKeyword.md)
- [`$autoModExempt[]`](./autoModExempt.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
