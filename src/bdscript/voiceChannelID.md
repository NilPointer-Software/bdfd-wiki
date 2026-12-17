# $voiceChannelID
Returns the ID of the voice or stage channel the command author is in. Returns nothing if they aren't in one.

## Syntax
```
$voiceChannelID
```

## Example
```
$nomention
$if[$voiceChannelID==]
You aren't in a voice channel.
$else
You're in <#$voiceChannelID>.
$endif
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You aren't in a voice channel.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    ⬆️ Not in voice, ⬇️ in the Lounge voice channel
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You're in <#Lounge>.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

```admonish tip
To get the voice channel of another user, use [`$voiceChannelID[]`](./voiceChannelIDComplex.md).
```

```admonish info
This function only works in a server. Used in a DM, it returns an error.
```
