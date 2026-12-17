# $addFile
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Shows a file added with [`$addAttachment[]`](./addAttachment.md) as a file component. Unlike a plain attachment, which Discord shows at the end of the message, a file component stays where you add it, so it can be placed between other components or inside a [container body](./addContainer.md), and it can be marked as a spoiler.

## Syntax
```
$addFile[Attachment name;Spoiler;(Container ID)]
```

```admonish warning title="Limit"
This function counts as a component. A message can have a maximum of 40 components.
```

### Parameters
- `Attachment name` `(Type: String || Flag: Required)`: The name of a file added with [`$addAttachment[]`](./addAttachment.md), for example `report.pdf`. The file has to be added before `$addFile[]` is used.
- `Spoiler` `(Type: Bool || Flag: Emptiable)`: If set to `yes`, the file is hidden behind a spoiler. Defaults to `no`.
- `Container ID` `(Type: String || Flag: Optional)`: The name of the [container body](./addContainer.md) to put the file in. If nothing is specified, the file is attached to the message.

```admonish fail title="It's important!"
If no attachment with that name was added, the function returns an error:
``No attachment named `report.pdf`, add it with `$addAttachment` first``
```

## Example
```
$nomention
$addAttachment[https://raw.githubusercontent.com/NilPointer-Software/bdfd-wiki/dev/README.md;readme.md]
$addContainer[docs;#5865F2]
$addTextDisplay[Here is the README of the wiki:;docs]
$addFile[readme.md;no;docs]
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
  content: <none>
  embed:
    description: "Here is the README of the wiki:"
    color: "#5865F2"
  attachments:
  - url: https://placehold.co/300x60/png?text=readme.md
```

The file `readme.md` is shown inside the container, under the text.

```admonish question title="What is this?"
How [`$addAttachment[]`](./addAttachment.md), [`$addContainer[]`](./addContainer.md) and [`$addTextDisplay[]`](./addTextDisplay.md) work?
```

```admonish info
Files also work in messages sent with [`$sendComponents[]`](./sendComponents.md) and [`$sendWebhookComponents[]`](./sendWebhookComponents.md). They can't be added when editing a message with [`$editComponents[]`](./editComponents.md).
```
