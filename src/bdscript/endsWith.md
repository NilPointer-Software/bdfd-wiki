# $endsWith
Checks if the text ends with at least one of the provided suffixes. Returns `true` or `false`.

## Syntax
```
$endsWith[Text;Suffix;...]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to check.
- `Suffix` `(Type: String || Flag: Emptiable)`: The suffix to look for. Separate more suffixes with `;`.

## Example
```
$nomention
$endsWith[$message;.png;.jpg;.gif]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example cat.png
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
    !example cat.PNG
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
    !example cat.png.txt
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    false
```

```admonish note
The check is case-sensitive: `cat.PNG` doesn't end with `.png`. Spaces in `Text` and in the suffixes are kept, so `$endsWith[hello ;hello]` returns `false`.
```

```admonish warning
An empty suffix always matches. A stray `;` at the end, like `$endsWith[$message;.png;]`, makes the function always return `true`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
