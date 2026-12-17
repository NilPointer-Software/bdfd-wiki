# $cloneChannel
Creates a copy of the current channel.

## Syntax
```
$cloneChannel
```

```admonish note
The copy gets the same name, type, topic, category, position, permission overwrites, slowmode, NSFW setting, and for voice channels the bitrate and user limit. Messages, pins, threads, webhooks and other settings such as forum tags aren't copied. Threads can't be cloned.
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
$cloneChannel
This channel was cloned!
```

``` discord yaml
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
    This channel was cloned!
```

```admonish tip
To clone another channel, or to get the ID of the new channel, use [`$cloneChannel[]`](./cloneChannelComplex.md).
```
