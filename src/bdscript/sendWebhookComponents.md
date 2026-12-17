# $sendWebhookComponents
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Sends the Components V2 components built so far as a webhook message. After sending, the components are cleared, so the rest of the code builds the command's own response from scratch. Returns the ID of the sent message if `Return message ID` is set to `yes`.

```admonish danger
Webhook URLs should be kept private, don't share them!
```

## Syntax
```
$sendWebhookComponents[Webhook URL;(Return message ID;Username;Avatar URL;Thread ID;Post title)]
```

### Parameters
- `Webhook URL` `(Type: URL || Flag: Required)`: The URL of the webhook to send the message with.
- `Return message ID` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, the function returns the ID of the sent message. Defaults to `no`.
- `Username` `(Type: String || Flag: Vacantable)`: Overrides the webhook's name for this message, up to 80 characters. If empty, the webhook's own name is used.
- `Avatar URL` `(Type: URL || Flag: Vacantable)`: Overrides the webhook's avatar for this message. If empty, the webhook's own avatar is used.
- `Thread ID` `(Type: Snowflake || Flag: Vacantable)`: Sends the message into this thread or forum post. It has to be in the webhook's channel.
- `Post title` `(Type: String || Flag: Vacantable)`: When the webhook belongs to a forum or media channel, creates a new post with this title, up to 100 characters.

```admonish warning
Use either `Thread ID` or `Post title`, not both.
```

## Buttons and Select Menus
Clicks on buttons and select menus in a webhook message go to the app that created the webhook. To handle them in an [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command, use a webhook your bot created, for example with [`$webhookCreate[]`](./webhookCreate.md). Link buttons work with any webhook.

## Mentions
A webhook message doesn't ping anyone unless you allow it with [`$allowUserMentions[]`](./allowUserMentions.md) or [`$allowRoleMentions[]`](./allowRoleMentions.md). A webhook can ping roles that aren't mentionable.

## Example
This example uses a webhook saved earlier in the server variable `statusWebhook`, for example with `$setServerVar[statusWebhook;$webhookCreate[$channelID;Status]]`.

```
$nomention
$addContainer[status;#57F287]
$addTextDisplay[## Server status;status]
$addTextDisplay[All services are online.;status]
$addActionRow[statusLinks;status]
$addButtonCV2[https://wiki.botdesignerdiscord.com;Status page;link;;;statusLinks]
$sendWebhookComponents[$getServerVar[statusWebhook];no;Status Bot]
Status posted!
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- username: Status Bot
  color: "#fff"
  bot: true
  content: <none>
  embed:
    description: |
      <b>Server status</b>
      All services are online.
    color: "#57F287"
  components:
    -
      - type: secondary
        label: Status page
        url: https://wiki.botdesignerdiscord.com
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Status posted!
```

```admonish question title="What is this?"
How [`$addContainer[]`](./addContainer.md), [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md), [`$getServerVar[]`](./getServerVar.md), [`$setServerVar[]`](./setServerVar.md) and [`$webhookCreate[]`](./webhookCreate.md) work?
```

```admonish info
- Files added with [`$addAttachment[]`](./addAttachment.md) and shown with [`$addFile[]`](./addFile.md) are sent with the message. Other attachments stay with the command's own response.
- The function can't be used inside `$async[]`, or while building a [modal](./newModal.md).
```

```admonish info title="Read more"
For more information, read the [Webhooks Guide](../guides/general/webhooks.md).
```
