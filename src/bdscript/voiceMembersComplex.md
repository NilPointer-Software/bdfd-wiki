# $voiceMembers[]
Returns the IDs of the users in the given voice or stage channel, separated by `, ` or by your own separator.

## Syntax
```
$voiceMembers[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The voice or stage channel. If left empty, the current channel is used, which must be a voice or stage channel.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the IDs. Defaults to `, `.

## Example
This example uses `>, <@` as the separator, so every ID becomes a mention:

```
$nomention
$if[$voiceMembers[$mentionedChannels[1]]==]
No one is in <#$mentionedChannels[1]>.
$else
In <#$mentionedChannels[1]>: <@$voiceMembers[$mentionedChannels[1];>, <@]>
$endif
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
    In <#Lounge>: <@Kuba>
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
    No one is in <#Lounge>.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md) and [`$mentionedChannels[]`](./mentionedChannels.md) work?
```

```admonish tip
- Bots in the voice channel are listed too.
- The IDs are sorted from the oldest account to the newest.
- To only count the users, use [`$voiceUserCount[]`](./voiceUserCountComplex.md).
```
