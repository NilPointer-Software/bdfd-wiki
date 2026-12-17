# $modifySticker
Changes the name, description or tags of a server sticker.

## Syntax
```
$modifySticker[Sticker ID/Name;Name;(Description;Tags;Guild ID)]
```

### Parameters
- `Sticker ID/Name` `(Type: String || Flag: Required)`: The sticker to change: its ID or its name.
- `Name` `(Type: String || Flag: Emptiable)`: The new name, 2-30 characters long. Leave it empty to keep the current name.
- `Description` `(Type: String || Flag: Vacantable)`: The new description, 2-100 characters long. Leave it empty to keep the current description.
- `Tags` `(Type: String || Flag: Vacantable)`: The new tags Discord uses to suggest the sticker, up to 200 characters. Leave them empty to keep the current tags.
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: The server the sticker is in. Defaults to the current server. The bot has to be in that server.

```admonish note title="Permissions"
The bot needs the **Manage Expressions** permission in the server.
```

## Example
```
$nomention
$modifySticker[$message[1];$message[2]]
Renamed `$message[1]` to `$message[2]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example party_old party
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Renamed <code>party_old</code> to <code>party</code>.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

### Changing the Description and Tags
Leave the name empty to keep it:
```
$nomention
$modifySticker[party;;Time to celebrate!;tada]
Updated the description and tags of `party`.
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
    Updated the description and tags of <code>party</code>.
```

```admonish warning
- A name or description of the wrong length, or tags longer than 200 characters, returns an error, and the sticker is not changed.
- Empty fields are kept, so this function can't remove a sticker's description.
- Names are case-sensitive. If two stickers have the same name, the function returns an error, so use the sticker ID instead.
```
