# $voicePullAll
Moves everyone who is in any voice or stage channel of the server, including the AFK channel, into one channel.

## Syntax
```
$voicePullAll[Target Channel ID]
```

### Parameters
- `Target Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel to move everyone to. It must be in the current server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `movemembers`

The bot also needs the `connect` permission in the target channel. The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[movemembers;You need the Move Members permission.]
$voicePullAll[$mentionedChannels[1]]
Moved everyone in voice to <#$mentionedChannels[1]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Meeting>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Moved everyone in voice to <#Meeting>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- The member who runs the command is moved too if they are in voice. The bot running the command never moves itself, but other bots in voice, such as music bots, are moved too.
- Members who are already in the target channel stay where they are.
- If no one is in voice, the function does nothing and doesn't return an error.
- Only one voice mass action, such as this function, [`$voiceMuteAll[]`](./voiceMuteAll.md) or [`$voiceMoveAll[]`](./voiceMoveAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
```

```admonish note
If the target channel isn't a voice or stage channel, the function returns the error `This is not a voice or stage channel`.
```

```admonish tip
To move the members of a single channel, use [`$voiceMoveAll[]`](./voiceMoveAll.md). To move a single member, use [`$moveMember[]`](./moveMember.md).
```
