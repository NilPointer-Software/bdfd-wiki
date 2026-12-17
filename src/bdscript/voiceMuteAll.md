# $voiceMuteAll
Server mutes everyone in a voice or stage channel. A server muted member can't speak in any voice channel of the server until they are unmuted.

## Syntax
```
$voiceMuteAll[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel whose members to server mute. It must be in the current server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicemute`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[voicemute;You need the Mute Members permission.]
$voiceMuteAll[$mentionedChannels[1]]
Server muted everyone in <#$mentionedChannels[1]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Lounge>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Server muted everyone in <#Lounge>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- Members who are already server muted are skipped.
- The member who runs the command is muted too if they are in that channel. The bot running the command never mutes itself, but other bots in the channel, such as music bots, are muted too.
- Only members who are in the channel when the command runs are muted. A server mute stays on after a member leaves voice, until someone removes it.
- Only one voice mass action, such as this function, [`$voiceMoveAll[]`](./voiceMoveAll.md) or [`$voiceKickAll[]`](./voiceKickAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
```

~~~admonish note
If the channel isn't a voice or stage channel, the function returns an error:

```discord yaml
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
    ❌ Function <code>$voiceMuteAll</code> at <code>3:35</code> returned an error: This is not a voice or stage channel
```
~~~

```admonish tip
To undo it, use [`$voiceUnmuteAll[]`](./voiceUnmuteAll.md). To mute a single member, use [`$serverMute[]`](./serverMute.md), and to stop everyone from hearing, use [`$voiceDeafenAll[]`](./voiceDeafenAll.md).
```
