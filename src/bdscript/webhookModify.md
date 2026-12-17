# $webhookModify
Changes the name, avatar or channel of a webhook. Leave a field empty to keep it as it is.

```admonish danger
Webhook URLs should be kept private, don't share them!
```

## Syntax
```
$webhookModify[Webhook URL;Name;(Avatar URL;Channel ID)]
```

### Parameters
- `Webhook URL` `(Type: URL || Flag: Required)`: The URL of the webhook to change, like `https://discord.com/api/webhooks/{id}/{token}`.
- `Name` `(Type: String || Flag: Emptiable)`: The new name of the webhook, up to 80 characters. Leave it empty to keep the current name.
- `Avatar URL` `(Type: URL || Flag: Vacantable)`: A link to the new avatar: a PNG, JPEG, GIF or WebP image of at most 8 MB. Leave it empty to keep the current avatar.
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: Moves the webhook to this channel. It has to be in the current server, and so does the webhook. Leave it empty to keep the webhook where it is.

```admonish warning
Discord doesn't allow webhook names that contain `discord` or `clyde`. For such a name the function returns an error with `Invalid Form Body`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managewebhooks` (only for moving the webhook to another channel)

## Example
```
$nomention
$var[hook;$webhookCreate[$channelID;Old name]]
$webhookModify[$var[hook];Announcements]
$webhookSend[$var[hook];Hello from the renamed webhook!]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- username: Announcements
  color: "#fff"
  bot: true
  content: |
    Hello from the renamed webhook!
```

```admonish question title="What is this?"
How [`$webhookCreate[]`](./webhookCreate.md), [`$webhookSend[]`](./webhookSend.md) and [`$var[]`](./var.md) work?
```

```admonish info title="Read more"
For more information, read the [Webhooks Guide](../guides/general/webhooks.md).
```
