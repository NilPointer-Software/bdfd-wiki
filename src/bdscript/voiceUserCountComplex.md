# $voiceUserCount[]
Returns how many users are in the given voice or stage channel.

## Syntax
```
$voiceUserCount[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The voice or stage channel. If left empty, the current channel is used, which must be a voice or stage channel.

## Example
```
$nomention
Users in <#$mentionedChannels[1]>: $voiceUserCount[$mentionedChannels[1]]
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
    Users in <#Lounge>: 1
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    ⬆️ While in the Lounge voice channel, ⬇️ after leaving it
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
    Users in <#Lounge>: 0
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

```admonish tip
- Bots in the voice channel are counted too.
- If the channel isn't a voice or stage channel, the function returns an error.
- To get the IDs of the users, use [`$voiceMembers[]`](./voiceMembersComplex.md).
```
