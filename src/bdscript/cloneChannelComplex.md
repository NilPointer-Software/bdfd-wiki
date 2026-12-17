# $cloneChannel[]
Creates a copy of the given channel and can return the new channel's ID.

## Syntax
```
$cloneChannel[Channel ID;(Return new channel ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to clone. Leave it empty to use the current channel.
- `Return new channel ID` `(Type: Bool || Flag: Optional)`: If `yes`, the function returns the ID of the new channel. Otherwise, it returns nothing.

```admonish note
The copy gets the same name, type, topic, category, position, permission overwrites, slowmode, NSFW setting, and for voice channels the bitrate and user limit. Messages, pins, threads, webhooks and other settings such as forum tags aren't copied, and cloning a category doesn't copy the channels inside it. Threads can't be cloned.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

```admonish note
Discord only lets the bot copy permission overwrites that allow or deny permissions the bot has itself. If the channel's overwrites use permissions the bot doesn't have, the clone fails. An administrator has every permission.
```

## Example
```
$nomention
Cloned! The new channel is <#$cloneChannel[$mentionedChannels[1];yes]>
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#general>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Cloned! The new channel is <#general>
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```
