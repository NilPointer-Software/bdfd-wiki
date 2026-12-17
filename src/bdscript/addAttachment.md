# $addAttachment
Downloads a file from a URL and attaches it to the bot's response message.

## Syntax
```
$addAttachment[Url;(Name)]
```

### Parameters
- `Url` `(Type: URL || Flag: Required)`: The link to the file to download.
- `Name` `(Type: String || Flag: Vacantable)`: The file name, with an extension, for example `cat.png`. Defaults to the file name at the end of the URL.

```admonish warning title="Limits"
- A message can have up to **10** attachments, and each one needs a different file name.
- All attachments of one message together can be up to **10 MB**.
- Each file also has to fit the server's upload limit: about **8 MB**; in servers with boost level 2 or 3 a file can use the whole 10 MB.
```

## Example
```
$nomention
$addAttachment[https://cdn.discordapp.com/embed/avatars/0.png;avatar.png]
Here is the default Discord avatar!
```

```discord yaml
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
    Here is the default Discord avatar!
  attachments:
  - url: https://cdn.discordapp.com/embed/avatars/0.png
```

### Showing the File in an Embed
To show an attached picture inside an embed, use its file name with `attachment://` in [`$image[]`](./image.md). Here no name is given, so the file keeps the name from the URL, `0.png`:

```
$nomention
$addAttachment[https://cdn.discordapp.com/embed/avatars/0.png]
$title[Default avatar]
$image[attachment://0.png]
```

```discord yaml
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
  embed:
    title: Default avatar
    image: https://cdn.discordapp.com/embed/avatars/0.png
```

```admonish question title="What is this?"
How [`$title[]`](./title.md) and [`$image[]`](./image.md) work?
```

```admonish fail title="It's important!"
If the URL doesn't end with a file name that has an extension, for example `https://example.com/download`, give the `Name` argument. Otherwise the function returns an error:
``Could not determine the file name from the URL, provide a name with an extension (e.g. `cat.png`)``
```

```admonish tip
In [Components V2](./addContainer.md) messages, you can place the file between other components with [`$addFile[]`](./addFile.md).
```
