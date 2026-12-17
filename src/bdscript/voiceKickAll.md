# $voiceKickAll
Disconnects everyone from a voice or stage channel. They stay in the server and can join voice again.

## Syntax
```
$voiceKickAll[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel to empty. It must be in the current server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `movemembers`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the example does.

## Example
```
$nomention
$onlyPerms[movemembers;You need the Move Members permission.]
$voiceKickAll[$mentionedChannels[1]]
Disconnected everyone from <#$mentionedChannels[1]>.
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
    Disconnected everyone from <#Lounge>.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish note
- The member who runs the command is disconnected too if they are in that channel. The bot running the command never disconnects itself, but other bots in the channel, such as music bots, are disconnected too.
- If no one is in the channel, the function does nothing and doesn't return an error.
- Only one voice mass action, such as this function, [`$voiceMuteAll[]`](./voiceMuteAll.md) or [`$voiceMoveAll[]`](./voiceMoveAll.md), can run in a server at a time. If another is still running, for example from a second command or an `$async` block, the function returns an error starting with `Another voice mass action`. Calling them one after another in the same command works.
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
    ❌ Function <code>$voiceKickAll</code> at <code>3:35</code> returned an error: This is not a voice or stage channel
```
~~~

```admonish tip
To disconnect a single member, use [`$disconnectMember[]`](./disconnectMember.md). To move everyone to another channel instead, use [`$voiceMoveAll[]`](./voiceMoveAll.md).
```
