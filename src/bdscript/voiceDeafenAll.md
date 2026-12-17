# $voiceDeafenAll
Server deafens everyone in a voice or stage channel. A server deafened member can't hear anyone in the server's voice channels until they are undeafened.

## Syntax
```
$voiceDeafenAll[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel whose members to server deafen. It must be in the current server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicedeafen`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[voicedeafen;You need the Deafen Members permission.]
$voiceDeafenAll[$mentionedChannels[1]]
Server deafened everyone in <#$mentionedChannels[1]>.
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
    Server deafened everyone in <#Lounge>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- Members who are already server deafened are skipped.
- The member who runs the command is deafened too if they are in that channel. The bot running the command never deafens itself, but other bots in the channel, such as music bots, are deafened too.
- Only members who are in the channel when the command runs are deafened. A server deafen stays on after a member leaves voice, until someone removes it.
- Only one voice mass action, such as this function, [`$voiceMoveAll[]`](./voiceMoveAll.md) or [`$voiceKickAll[]`](./voiceKickAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
```

```admonish note
If the channel isn't a voice or stage channel, the function returns the error `This is not a voice or stage channel`.
```

```admonish tip
To undo it, use [`$voiceUndeafenAll[]`](./voiceUndeafenAll.md). To deafen a single member, use [`$serverDeafen[]`](./serverDeafen.md), and to stop everyone from speaking, use [`$voiceMuteAll[]`](./voiceMuteAll.md).
```
