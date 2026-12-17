# $serverStickers
Returns the IDs of a server's stickers.

## Syntax
```
$serverStickers[Guild ID;(Separator)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the stickers of. Leave it empty to use the current server. The bot has to be in that server.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the IDs. Defaults to `, `.

## Example
```
$nomention
Sticker IDs: $serverStickers[;, ]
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
    Sticker IDs: 1300000000000000001, 1300000000000000002
```

If the server has no stickers, the function returns nothing.

```admonish tip
Use [`$stickerData[]`](./stickerData.md) to get a sticker's name and other details from its ID, and [`$addMessageSticker[]`](./addMessageSticker.md) to send it.
```
