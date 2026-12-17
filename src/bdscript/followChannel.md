# $followChannel
Follows an announcement channel, so the messages published in it are also posted in the target channel. Discord posts them with a follower webhook that it creates in the target channel. Returns the ID of that webhook if `Return webhook ID` is set to `yes`.

## Syntax
```
$followChannel[Announcement channel ID;Target channel ID;(Return webhook ID)]
```

### Parameters
- `Announcement channel ID` `(Type: Snowflake || Flag: Required)`: The announcement channel to follow. It can be in another server, as long as the bot can see it.
- `Target channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the published messages are posted in. Leave it empty to use the current channel.
- `Return webhook ID` `(Type: Bool || Flag: Optional)`: If set to `yes`, the function returns the ID of the follower webhook. Defaults to `no`.

```admonish warning title="Community Servers Only"
Discord only allows announcement channels in Community servers. The target channel can be in any server the bot is in.
```

```admonish note
Only messages that are published reach the target channel, for example with [`$publishMessage[]`](./publishMessage.md). To stop following, delete the follower webhook in the server's **Integrations** settings.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managewebhooks` (in the target channel)

## Example
```
$nomention
$followChannel[$mentionedChannels[1];]
This channel now gets the announcements from <#$mentionedChannels[1]>!
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#announcements>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    This channel now gets the announcements from <#announcements>!
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

```admonish info
If the channel to follow isn't an announcement channel, the function returns the error `The channel to follow is not an announcement channel`.
```

```admonish info title="Read more"
For more information, read the [Webhooks Guide](../guides/general/webhooks.md).
```
