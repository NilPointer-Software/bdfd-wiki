# $deleteEmojis
Deletes one or more custom emojis from a server. If any of the given emojis isn't found, nothing is deleted.

## Syntax
```
$deleteEmojis[Guild ID;Emoji ID/Name;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to delete the emojis from. Leave it empty to use the current server. The bot has to be in that server.
- `Emoji ID/Name` `(Type: String || Flag: Required)`: The emoji to delete: its ID, its name, or the emoji itself (`<:name:ID>`). Use semicolons `;` to separate multiple emojis.

```admonish note title="Permissions"
The bot needs the **Manage Expressions** permission in the server.
```

## Example
```
$nomention
$deleteEmojis[;$message[1];$message[2]]
Deleted the emojis `$message[1]` and `$message[2]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example old_logo old_banner
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Deleted the emojis <code>old_logo</code> and <code>old_banner</code>.
```

When one of the emojis doesn't exist, the function returns an error and none of the emojis are deleted:

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example old_logo missing_emoji
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$deleteEmojis</code> at <code>2:39</code> returned an error: Emoji 'missing_emoji' not found in the server!
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

```admonish tip
Names are case-sensitive. If two emojis have the same name, the first one found is deleted, so use the emoji ID when you need a specific one.
To delete a single emoji by ID, you can also use [`$removeEmoji[]`](./removeEmoji.md).
```
