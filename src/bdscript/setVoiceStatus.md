# $setVoiceStatus
Sets the status text shown under a voice channel in the channel list, or clears it.

## Syntax
```
$setVoiceStatus[Channel ID;(Text)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The voice channel to set the status of. Leave it empty to use the current channel, which works when the command is used in the text chat of a voice channel.
- `Text` `(Type: String || Flag: Vacantable)`: The status text, up to 500 characters. Leave it empty to clear the status.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

The bot also needs the **Set Voice Channel Status** permission in the channel.

## Example
```
$nomention
$setVoiceStatus[$mentionedChannels[1];🎮 Game night]
Updated the status of <#$mentionedChannels[1]>.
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
    Updated the status of <#voice-1>.
```

### Clearing the Status
```
$nomention
$setVoiceStatus[$mentionedChannels[1]]
Cleared the status of <#$mentionedChannels[1]>.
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
    Cleared the status of <#voice-1>.
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

```admonish warning
- Discord shows the status only while someone is in the channel, and clears it when the last member leaves. Set it again after people join.
- Only voice channels have a status. Stage channels and text channels return an error.
```
