# $voiceMoveAll
Moves everyone from one voice or stage channel to another.

## Syntax
```
$voiceMoveAll[Source Channel ID;Target Channel ID]
```

### Parameters
- `Source Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel to move members out of. It must be in the current server.
- `Target Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel to move them to. It must be in the current server and can't be the source channel.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `movemembers`

The bot also needs the `connect` permission in the target channel. The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[movemembers;You need the Move Members permission.]
$voiceMoveAll[$mentionedChannels[1];$mentionedChannels[2]]
Moved everyone from <#$mentionedChannels[1]> to <#$mentionedChannels[2]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Lounge> <#Music>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Moved everyone from <#Lounge> to <#Music>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- The member who runs the command is moved too if they are in the source channel. The bot running the command never moves itself, but other bots in the channel, such as music bots, are moved too.
- If no one is in the source channel, the function does nothing and doesn't return an error.
- Only one voice mass action, such as this function, [`$voiceMuteAll[]`](./voiceMuteAll.md) or [`$voiceKickAll[]`](./voiceKickAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
- To move members from every voice channel at once, use [`$voicePullAll[]`](./voicePullAll.md).
```

~~~admonish note
If both channels are the same, the function returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Lounge> <#Lounge>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$voiceMoveAll</code> at <code>3:56</code> returned an error: The source and target channels are the same
```

If either channel isn't a voice or stage channel, the error is `This is not a voice or stage channel`.
~~~

```admonish tip
To move a single member, use [`$moveMember[]`](./moveMember.md). To disconnect everyone instead, use [`$voiceKickAll[]`](./voiceKickAll.md).
```
