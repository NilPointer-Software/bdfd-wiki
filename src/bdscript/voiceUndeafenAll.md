# $voiceUndeafenAll
Removes the server deafen from everyone in a voice or stage channel. Members who deafened themselves stay deafened, since only they can undeafen themselves.

## Syntax
```
$voiceUndeafenAll[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel whose members to undeafen. It must be in the current server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicedeafen`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[voicedeafen;You need the Deafen Members permission.]
$voiceUndeafenAll[$mentionedChannels[1]]
Removed the server deafen from everyone in <#$mentionedChannels[1]>.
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
    Removed the server deafen from everyone in <#Lounge>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- Members who aren't server deafened are skipped.
- Discord only lets bots change a server deafen while the member is in voice. Members who left voice while server deafened stay deafened until they join a voice channel again and are undeafened there.
- Only one voice mass action, such as this function, [`$voiceMoveAll[]`](./voiceMoveAll.md) or [`$voiceKickAll[]`](./voiceKickAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
```

```admonish note
If the channel isn't a voice or stage channel, the function returns the error `This is not a voice or stage channel`.
```

```admonish tip
To server deafen everyone in a channel, use [`$voiceDeafenAll[]`](./voiceDeafenAll.md). To undeafen a single member, use [`$serverDeafen[]`](./serverDeafen.md) with `no`.
```
