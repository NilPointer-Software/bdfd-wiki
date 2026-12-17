# $suppressEmbeds
Hides the link previews (embeds) on the bot's response, so links in it are sent without a preview.

## Syntax
```
$suppressEmbeds
```

## Example
```
$nomention
$suppressEmbeds
Read the guide here: https://wiki.botdesignerdiscord.com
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
    Read the guide here: <a href="https://wiki.botdesignerdiscord.com">https://wiki.botdesignerdiscord.com</a>
```

```admonish warning
This hides every embed on the response, including the ones made with functions like [`$title[]`](./title.md) and [`$description[]`](./description.md). To hide the preview of a single link instead, write it as `<https://example.com>`.
```

```admonish info
To hide or show the embeds of a message that was already sent, use [`$suppressEmbeds[]`](./suppressEmbedsComplex.md).
```
