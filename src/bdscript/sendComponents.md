# $sendComponents
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Sends the Components V2 components built so far as a new message to a channel. After sending, the components are cleared, so the rest of the code builds the command's own response from scratch. This lets one command send several Components V2 messages, or a Components V2 message next to a plain text reply. It also works in slash commands.

## Syntax
```
$sendComponents[Channel ID;(Return message ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel to send the message to.
- `Return message ID` `(Type: Bool || Flag: Optional)`: If set to `yes`, the function returns the ID of the sent message. Defaults to `no`.

```admonish fail title="It's important!"
Add at least one component before using this function, for example with [`$addTextDisplay[]`](./addTextDisplay.md). Otherwise it returns an error:
`No Components V2 components to send. Add some first, for example with $addTextDisplay`
```

## Example
```
$nomention
$addContainer[news;#57F287]
$addTextDisplay[## Server update;news]
$addTextDisplay[The event starts tomorrow at 18:00!;news]
$addActionRow[newsButtons;news]
$addButtonCV2[going;I'm going;success;;;newsButtons]
$var[messageID;$sendComponents[$channelID;yes]]
Announcement sent! Message ID: $var[messageID]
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
    description: |
      <b>Server update</b>
      The event starts tomorrow at 18:00!
    color: "#57F287"
  components:
    -
      - type: success
        label: I'm going
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Announcement sent! Message ID: 1234567890123456789
```

```admonish question title="What is this?"
How [`$addContainer[]`](./addContainer.md), [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md), [`$var[]`](./var.md) and [`$channelID`](./channelID.md) work?
```

```admonish info
- As with the command's own response, [`$allowUserMentions[]`](./allowUserMentions.md) and [`$allowRoleMentions[]`](./allowRoleMentions.md) limit who gets pinged.
- Files added with [`$addAttachment[]`](./addAttachment.md) and shown with [`$addFile[]`](./addFile.md) are sent with the message. Other attachments stay with the command's own response.
- To change the message later, use [`$editComponents[]`](./editComponents.md).
- The function can't be used inside `$async[]`, or while building a [modal](./newModal.md).
```
