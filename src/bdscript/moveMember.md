# $moveMember
Moves a member who is in a voice channel to another voice or stage channel.

## Syntax
```
$moveMember[User ID;Channel ID]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to move. They must already be in a voice channel.
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The voice or stage channel to move them to. It must be in the same server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `movemembers`

The bot also needs to see both voice channels and to have the `Connect` permission in the channel it moves the member to.

## Example
```
$nomention
$onlyIf[$voiceChannelID!=;You need to be in a voice channel first.]
$moveMember[$authorID;$mentionedChannels[1]]
Moved you to <#$mentionedChannels[1]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Music>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Moved you to <#Music>.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    ⬆️ Was in the Lounge voice channel, ⬇️ not in voice
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Music>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You need to be in a voice channel first.
```

```admonish question title="What is this?"
How [`$onlyIf[]`](./onlyIf.md), [`$voiceChannelID`](./voiceChannelID.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

~~~admonish note
If the target channel isn't a voice or stage channel, the function returns an error:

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
    ❌ Function <code>$moveMember</code> at <code>3:43</code> returned an error: This is not a voice or stage channel
```
~~~

```admonish warning
Discord can only move members who are already in a voice channel. Moving someone who isn't returns an error ending in `Discord said: Target user is not connected to voice.`, so check first, like the example does with [`$voiceChannelID`](./voiceChannelID.md). To check another member, use [`$voiceChannelID[]`](./voiceChannelIDComplex.md).
```

```admonish tip
To disconnect a member from voice instead, use [`$disconnectMember[]`](./disconnectMember.md).
```
