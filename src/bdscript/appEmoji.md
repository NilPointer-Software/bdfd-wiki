# $appEmoji
Returns one of your bot's application emojis. Application emojis are uploaded to the bot itself instead of a server, so the bot can use them in every server it's in. By default, the emoji is returned ready to use in a message.

## Syntax
```
$appEmoji[Emoji ID/Name;(Property)]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`: The application emoji: its ID, its name, or the emoji itself (`<:name:ID>`).
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return. Defaults to `mention`. One of:
  - `mention`: the emoji ready to use in a message, like `<:name:ID>` (`<a:name:ID>` for animated emojis).
  - `id`: the emoji's ID.
  - `name`: the emoji's name.
  - `animated`: `true` if the emoji is animated, otherwise `false`.
  - `url`: a link to the emoji's image (`.gif` for animated emojis, `.png` otherwise).

## Example
This example uses an application emoji named `star`.
```
$nomention
Emoji: $appEmoji[star]
ID: $appEmoji[star;id]
Animated: $appEmoji[star;animated]
$title[$appEmoji[star;name]]
$image[$appEmoji[star;url]]
```

``` discord yaml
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
    Emoji: <e:https://cdn.discordapp.com/embed/avatars/0.png>
    ID: 1582872394597666978
    Animated: false
  embed:
    title: star
    image: https://cdn.discordapp.com/embed/avatars/0.png
```

```admonish tip
Add application emojis with [`$addAppEmoji[]`](./addAppEmoji.md) or on your application's **Emojis** page in the [Discord Developer Portal](https://discord.com/developers/applications).
For an emoji of the current server, use [`$emojiData[]`](./emojiData.md) instead.
```

```admonish note
If the bot has no application emoji with that ID or name, the function returns an error. Names are case-sensitive.
```
