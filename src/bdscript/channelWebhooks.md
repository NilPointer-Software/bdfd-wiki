# $channelWebhooks
Lists the webhooks of a channel in the current server, one property per webhook, separated by the separator.

```admonish danger
Webhook URLs should be kept private, don't share them!
```

## Syntax
```
$channelWebhooks[Channel ID;(Property;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to list the webhooks of. Leave it empty to use the current channel. It has to be in the current server.
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return for each webhook. Defaults to `id`. Webhook properties:
  - `id` - The ID of the webhook.
  - `name` - The name of the webhook.
  - `url` - The URL of the webhook. Only returned for webhooks your bot created, for example with [`$webhookCreate[]`](./webhookCreate.md). It is empty for all other webhooks.
  - `channelID` - The ID of the channel the webhook posts in.
  - `creatorID` - The ID of the user or bot that created the webhook.
  - `type` - `incoming` for ordinary webhooks, `follower` for webhooks that post messages from a followed announcement channel (see [`$followChannel[]`](./followChannel.md)), or `application` for webhooks of apps.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the values. Defaults to `, `.

```admonish note
The function returns nothing when the channel has no webhooks. The values are always in the same order, so lists of different properties line up: the first `name` belongs to the first `id`, and so on. Webhooks without a URL still get an empty spot in a `url` list.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managewebhooks`

## Example
```
$nomention
Names: $channelWebhooks[;name]
Types: $channelWebhooks[;type]
Created by: $channelWebhooks[;creatorID]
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
    Names: GitHub, Logs
    Types: incoming, incoming
    Created by: 390515191819010058, 1009018156494368798
```

```admonish info title="Read more"
For more information, read the [Webhooks Guide](../guides/general/webhooks.md).
```
