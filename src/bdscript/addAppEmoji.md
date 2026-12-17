# $addAppEmoji
Uploads a new application emoji to your bot. Application emojis belong to the bot itself instead of a server, so the bot can use them in every server it's in, even ones that don't have the emoji.

## Syntax
```
$addAppEmoji[Name;Url;(Return emoji)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The name of the new emoji. It has to be 2-32 characters long and can only contain letters, digits and underscores `_`. The bot can't have two application emojis with the same name.
- `Url` `(Type: URL || Flag: Required)`: A direct link to the emoji's image. PNG, JPEG, GIF and WebP images of at most 256 KB are accepted. An animated GIF makes an animated emoji.
- `Return emoji` `(Type: Bool || Flag: Vacantable)`: If `yes`, the function returns the new emoji (`<:name:ID>`), ready to use in a message. Otherwise, it returns nothing.

## Example
```
$nomention
$var[emoji;$addAppEmoji[$message[1];$message[2];yes]]
Added $var[emoji] as an app emoji!
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example wave https://cdn.discordapp.com/embed/avatars/0.png
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Added <e:https://cdn.discordapp.com/embed/avatars/0.png> as an app emoji!
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) and [`$var[]`](./var.md) work?
```

```admonish tip
You can also see and manage your bot's application emojis in the [Discord Developer Portal](https://discord.com/developers/applications), on your application's **Emojis** page.
Use [`$appEmoji[]`](./appEmoji.md) to get an application emoji later and [`$deleteAppEmoji[]`](./deleteAppEmoji.md) to delete it.
```

```admonish note
Discord limits how many application emojis a bot can have (2000 at the time of writing). To add an emoji to the current server instead, use [`$addEmoji[]`](./addEmoji.md).
```
