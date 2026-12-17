# $deleteStickers
Deletes one or more stickers from a server. If any of the given stickers isn't found, nothing is deleted.

## Syntax
```
$deleteStickers[Guild ID;Sticker ID/Name;...]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to delete the stickers from. Leave it empty to use the current server. The bot has to be in that server.
- `Sticker ID/Name` `(Type: String || Flag: Required)`: The sticker to delete: its ID or its name. Use semicolons `;` to separate multiple stickers.

```admonish note title="Permissions"
The bot needs the **Manage Expressions** permission in the server.
```

## Example
```
$nomention
$deleteStickers[;$message[1];$message[2]]
Deleted the stickers `$message[1]` and `$message[2]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example old_wave old_cat
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Deleted the stickers <code>old_wave</code> and <code>old_cat</code>.
```

When one of the stickers doesn't exist, the function returns an error and none of the stickers are deleted:

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example old_wave missing_sticker
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$deleteStickers</code> at <code>2:41</code> returned an error: Sticker 'missing_sticker' not found in the server!
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

```admonish tip
Names are case-sensitive. If two stickers have the same name, the function returns an error, so use the sticker ID instead. You can find the IDs with [`$serverStickers[]`](./serverStickers.md).
```
