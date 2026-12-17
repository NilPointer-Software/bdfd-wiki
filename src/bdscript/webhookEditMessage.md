# $webhookEditMessage
Changes the text of a message that a webhook sent. Embeds, components and attachments of the message stay as they are.

```admonish danger
Webhook URLs should be kept private, don't share them!
```

## Syntax
```
$webhookEditMessage[Webhook URL;Message ID;Content;(Thread ID)]
```

### Parameters
- `Webhook URL` `(Type: URL || Flag: Required)`: The URL of the webhook that sent the message, like `https://discord.com/api/webhooks/{id}/{token}`.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The ID of the message to edit.
- `Content` `(Type: String || Flag: Emptiable)`: The new text of the message, up to 2000 characters. Leaving it empty only works when the message has embeds.
- `Thread ID` `(Type: Snowflake || Flag: Vacantable)`: The thread or forum post the message is in. Required when the message is in a thread or forum post, otherwise Discord answers `Unknown Message`.

```admonish note
A webhook can only edit its own messages. To get the ID of a webhook message, set the `Return ID` argument of [`$webhookSend[]`](./webhookSend.md) (its 16th argument) or the `Return message ID` argument of [`$sendWebhookComponents[]`](./sendWebhookComponents.md) to `yes`.
```

## Example
This example edits a status message saved earlier in the server variables `statusWebhook` and `statusMessage`, for example with:

```
$nomention
$var[hook;$webhookCreate[$channelID;Status]]
$setServerVar[statusWebhook;$var[hook]]
$setServerVar[statusMessage;$webhookSend[$var[hook];Checking services...;;;;;;;;;;;;;;yes]]
Status message posted!
```

Then, this command edits the message:

```
$nomention
$webhookEditMessage[$getServerVar[statusWebhook];$getServerVar[statusMessage];All services are online.]
Status updated!
```

```discord yaml
- username: Status
  color: "#fff"
  bot: true
  edited: true
  content: |
    All services are online.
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
    Status updated!
```

```admonish question title="What is this?"
How [`$webhookCreate[]`](./webhookCreate.md), [`$webhookSend[]`](./webhookSend.md), [`$setServerVar[]`](./setServerVar.md), [`$getServerVar[]`](./getServerVar.md) and [`$var[]`](./var.md) work?
```

```admonish info title="Read more"
For more information, read the [Webhooks Guide](../guides/general/webhooks.md).
```
