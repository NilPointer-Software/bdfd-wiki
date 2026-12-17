# $emojisFromMessage
Returns every emoji found in the given text, in the order they appear. Both custom emojis (`<:name:ID>`) and standard emojis (like 🍕) are found.

## Syntax
```
$emojisFromMessage[Text;(Separator)]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to look for emojis in.
- `Separator` `(Type: String || Flag: Vacantable)`: The separator to put between the emojis. Defaults to `, `. If left empty, the emojis are joined with nothing.

## Example
```
$nomention
Found: $emojisFromMessage[$message; ]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example I love 🍕 and <e:https://cdn.discordapp.com/emojis/1326342486766915667.png> 👍🏽 a lot
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Found: 🍕 <e:https://cdn.discordapp.com/emojis/1326342486766915667.png> 👍🏽
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

```admonish note
Emojis made of several characters, like 👍🏽 (with a skin tone) or flags, count as one emoji.
Plain characters such as digits, `#` or `™` aren't returned.
If the text has no emojis, the function returns nothing.
```
