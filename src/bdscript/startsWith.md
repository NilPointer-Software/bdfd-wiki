# $startsWith
Checks if the text starts with at least one of the provided prefixes. Returns `true` or `false`.

## Syntax
```
$startsWith[Text;Prefix;...]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to check.
- `Prefix` `(Type: String || Flag: Emptiable)`: The prefix to look for. Separate more prefixes with `;`.

## Example
```
$nomention
$startsWith[$message;https://;http://]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://discord.com
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    true
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example HTTPS://discord.com
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    false
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example discord.com
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    false
```

```admonish note
The check is case-sensitive: `HTTPS://` doesn't start with `https://`. Spaces in `Text` and in the prefixes are kept, so `$startsWith[ hello;hello]` returns `false`.
```

```admonish warning
An empty prefix always matches. A stray `;` at the end, like `$startsWith[$message;https://;]`, makes the function always return `true`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
