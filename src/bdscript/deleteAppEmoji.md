# $deleteAppEmoji
Deletes one of your bot's application emojis. Application emojis are uploaded to the bot itself instead of a server.

## Syntax
```
$deleteAppEmoji[Emoji ID/Name]
```

### Parameters
- `Emoji ID/Name` `(Type: String || Flag: Required)`: The application emoji to delete: its ID, its name, or the emoji itself (`<:name:ID>`).

## Example
```
$nomention
$deleteAppEmoji[$message[1]]
Deleted the app emoji `$message[1]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example old_logo
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Deleted the app emoji <code>old_logo</code>.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

```admonish warning
Deleting an application emoji can't be undone, and the emoji stops showing in every message that uses it.
If the bot has no application emoji with that ID or name, the function returns an error. Names are case-sensitive.
```

```admonish tip
To delete an emoji of a server instead, use [`$removeEmoji[]`](./removeEmoji.md) or [`$deleteEmojis[]`](./deleteEmojis.md).
```
