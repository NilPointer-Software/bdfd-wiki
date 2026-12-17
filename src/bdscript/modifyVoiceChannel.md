# $modifyVoiceChannel
Changes the bitrate, user limit, region or video quality of a voice or stage channel.

## Syntax
```
$modifyVoiceChannel[Channel ID;(Bitrate;User limit;Region;Video quality)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The voice or stage channel to change. Leave it empty to use the current channel, which works when the command is used in the text chat of a voice channel.
- `Bitrate` `(Type: Integer || Flag: Vacantable)`: The audio bitrate in kbps, from 8 to 96. Servers with boosts can go higher, up to 384 at boost level 3.
- `User limit` `(Type: Integer || Flag: Vacantable)`: How many members can join the channel at once. `0` removes the limit. Up to 99 for voice channels and 10000 for stage channels.
- `Region` `(Type: String || Flag: Vacantable)`: The voice region ID, such as `us-east`, `rotterdam` or `japan`. Use `auto` to let Discord pick the region.
- `Video quality` `(Type: Enum || Flag: Vacantable)`: `auto` lets Discord pick the video quality, `full` always uses 720p.

```admonish tip
Leave a parameter empty, or use `!unchanged`, to keep its current value. At least one value has to be given, otherwise the function returns the error `Nothing to change`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

## Example
```
$nomention
$modifyVoiceChannel[$mentionedChannels[1];64;10]
Set the bitrate of <#$mentionedChannels[1]> to 64 kbps and its user limit to 10.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#voice-1>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Set the bitrate of <#voice-1> to 64 kbps and its user limit to 10.
```

### Changing the Region
Leave the bitrate and user limit empty to keep them:
```
$nomention
$modifyVoiceChannel[$mentionedChannels[1];;;$message[2];full]
Region set to $message[2], video quality set to full.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#voice-1> rotterdam
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Region set to rotterdam, video quality set to full.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#voice-1> auto
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Region set to auto, video quality set to full.
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) and [`$message[]`](./messageComplex.md) work?
```

```admonish warning
A bitrate above what the server's boost level allows is rejected by Discord, and the function returns an error. Without boosts, `384` fails with Discord's message `int32 value should be less than or equal to 96000.`
```

```admonish tip
Use [`$voiceUserLimit[]`](./voiceUserLimit.md) to read a channel's user limit, and [`$modifyChannel[]`](./modifyChannel.md) to rename or move a voice channel.
```
