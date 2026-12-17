# $emojiData
Returns information about a custom emoji of the current server.

## Syntax
```
$emojiData[Emoji ID/Name;Property;(Separator)]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`: The emoji: its ID, its name, or the emoji itself (`<:name:ID>`).
- `Property` `(Type: Enum || Flag: Required)`: What to return. One of:
  - `id`: the emoji's ID.
  - `name`: the emoji's name.
  - `mention`: the emoji ready to use in a message, like `<:name:ID>` (`<a:name:ID>` for animated emojis).
  - `animated`: `true` if the emoji is animated, otherwise `false`.
  - `managed`: `true` if the emoji is managed by an integration (for example Twitch), otherwise `false`.
  - `available`: `false` if the emoji can't be used right now, for example because the server lost a boost level, otherwise `true`.
  - `requireColons`: `true` if the emoji has to be wrapped in colons `:` to be used, otherwise `false`.
  - `roles`: the IDs of the roles allowed to use the emoji. Returns nothing when everyone can use it.
  - `creatorID`: the ID of the user who uploaded the emoji.
  - `url`: a link to the emoji's image (`.gif` for animated emojis, `.png` otherwise).
- `Separator` `(Type: String || Flag: Vacantable)`: The separator to put between the role IDs of `roles`. Defaults to `, `.

```admonish note title="Permissions"
`creatorID` needs the bot to have the **Manage Expressions** permission in the server. Without it, `creatorID` returns nothing.
```

## Example
```
$nomention
Name: $emojiData[cat;name]
ID: $emojiData[cat;id]
Animated: $emojiData[cat;animated]
Available: $emojiData[cat;available]
Creator ID: $emojiData[cat;creatorID]
Mention: $emojiData[cat;mention]
$thumbnail[$emojiData[cat;url]]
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
    Name: cat
    ID: 1326342486766915667
    Animated: false
    Available: true
    Creator ID: 390515191819010058
    Mention: <e:https://cdn.discordapp.com/emojis/1326342486766915667.png>
  embed:
    thumbnail: https://cdn.discordapp.com/emojis/1326342486766915667.png
```

```admonish note
The emoji has to be in the server the command is used in. If it isn't found, the function returns an error. Names are case-sensitive, and if two emojis share a name, the first one found is used, so use the emoji ID when you need a specific one.
For one of your bot's application emojis, use [`$appEmoji[]`](./appEmoji.md) instead.
```
