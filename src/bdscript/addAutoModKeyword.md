# $addAutoModKeyword
Adds keywords, regexes, allowed words or presets to the AutoMod rule started with [`$newAutoModRule[]`](./newAutoModRule.md). These decide which messages (or member profiles) the rule triggers on.

See [Building a Rule](./newAutoModRule.md#building-a-rule) for how the AutoMod functions fit together.

## Syntax
```
$addAutoModKeyword[Type;Value;...]
```

### Parameters
- `Type` `(Type: Enum || Flag: Required)`: What the values are. See the table below.
- `Value` `(Type: String || Flag: Required)`: The keyword, regex, allowed word or preset to add. Separate several values with `;`.

| Type | Adds | Rule triggers |
| --- | --- | --- |
| `keyword` | Words or phrases the rule looks for. | `keyword`, `memberProfile` |
| `regex` | Regular expressions the rule looks for. | `keyword`, `memberProfile` |
| `allow` | Words or phrases the rule ignores, even when they match a keyword, regex or preset. | `keyword`, `keywordPreset`, `memberProfile` |
| `preset` | Discord's own word lists: `profanity`, `sexualContent` and `slurs`. | `keywordPreset` |

### How Keywords Match
Keywords aren't case-sensitive. Use `*` at the start or end of a keyword to match part of a word:

| Keyword | Matches |
| --- | --- |
| `cat` | Only the whole word "cat". |
| `cat*` | Words that start with "cat", like "category". |
| `*cat` | Words that end with "cat", like "bobcat". |
| `*cat*` | "cat" anywhere, like "locate". |

Regexes use the [Rust regex syntax](https://docs.rs/regex/latest/regex/#syntax).

```admonish tip
A `]`, `;` or `\` inside a regex would end the argument or be read as an escape. Write them as `\]`, `\;` and `\\` (see [Character Escaping](../guides/other/characterEscaping.md)), or use groups such as `(i|1)` instead of character classes like `[i1]`.
```

```admonish warning title="Limits"
- A rule can have up to 1000 keywords of at most 60 characters each.
- A rule can have up to 10 regexes of at most 260 characters each.
- A rule can have up to 100 allowed words (1000 for `keywordPreset` rules) of at most 60 characters each.
- Values can't be empty.
```

```admonish fail title="It's important!"
- Use [`$newAutoModRule[]`](./newAutoModRule.md) before this function. Otherwise it returns an error:
  ``Start a rule with `$newAutoModRule` first``
- A type that doesn't fit the rule's trigger (see the table) returns an error. For example, `preset` only works for `keywordPreset` rules.
- `keyword` and `memberProfile` rules need at least one keyword or regex, and `keywordPreset` rules need at least one preset. Otherwise, [`$createAutoModRule[]`](./createAutoModRule.md) returns an error.
```

## Examples
A `keyword` rule with keywords, a regex and an allowed phrase:

```
$nomention
$newAutoModRule[Fake Nitro;keyword]
$addAutoModKeyword[keyword;free nitro;*nitro-gift*]
$addAutoModKeyword[regex;n(i|1)tr(o|0) g(i|1)ft]
$addAutoModKeyword[allow;nitro gift card]
$addAutoModAction[block]
$createAutoModRule[]
Fake Nitro messages are now blocked.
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
    Fake Nitro messages are now blocked.
```

A `keywordPreset` rule that uses two of Discord's lists, but lets two mild words through:

```
$nomention
$newAutoModRule[Bad words;keywordPreset]
$addAutoModKeyword[preset;profanity;slurs]
$addAutoModKeyword[allow;hell;damn]
$addAutoModAction[block]
$createAutoModRule[]
Profanity and slurs are now blocked, except for "hell" and "damn".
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
    Profanity and slurs are now blocked, except for "hell" and "damn".
```

```admonish question title="What is this?"
- How [`$newAutoModRule[]`](./newAutoModRule.md) works?
- How [`$addAutoModAction[]`](./addAutoModAction.md) works?
- How [`$createAutoModRule[]`](./createAutoModRule.md) works?
```

## Related Functions
- [`$newAutoModRule[]`](./newAutoModRule.md)
- [`$addAutoModAction[]`](./addAutoModAction.md)
- [`$autoModExempt[]`](./autoModExempt.md)
- [`$createAutoModRule[]`](./createAutoModRule.md)
