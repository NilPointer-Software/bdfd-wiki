# $checkContains
Checks if the text contains at least one of the provided phrases. Returns `true` or `false`.

## Syntax
```
$checkContains[Text;Phrases;...]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text that will be checked.
- `Phrases` `(Type: String || Flag: Emptiable)`: The phrases/words the bot will check for in `Text`. Separate phrases using `;`.

## Example
```
$nomention
$checkContains[$message;hi;hello]
```

``` discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example bye
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    false
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example hello
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    true
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example hi bye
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
    !example Hello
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
    !example this is fine
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    true
```

```admonish note
The check is case-sensitive, so `Hello` doesn't contain `hello`. It also looks for the phrase anywhere in the text, not as a whole word: `this is fine` contains `hi`, because "t**hi**s" has it inside.
```

```admonish warning
An empty phrase always matches. A stray `;` at the end, like `$checkContains[$message;hi;]`, makes the function always return `true`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
