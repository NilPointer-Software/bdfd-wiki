# $reverseText
Reverses the provided text. Emojis (including ones with skin tones or made of several people) and accented letters are kept whole instead of being split apart.

## Syntax
```
$reverseText[Text]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to reverse.

## Example
```
$nomention
$reverseText[$message]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Hello 👋🏽 café
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    éfac 👋🏽 olleH
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example racecar
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    racecar
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
