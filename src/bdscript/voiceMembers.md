# $voiceMembers
Returns the IDs of the users in the current voice channel, separated by `, `. Use it in the text chat of a voice or stage channel.

## Syntax
```
$voiceMembers
```

## Example
```
$nomention
Users in this voice channel: $voiceMembers
```

- In the text chat of a voice channel:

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
    Users in this voice channel: 390515191819010058
```

~~~admonish note
Used in a channel that isn't a voice or stage channel, it returns an error:

```discord yaml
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
    ❌ Function <code>$voiceMembers</code> at <code>2:43</code> returned an error: This is not a voice or stage channel
```
~~~

```admonish tip
- Bots in the voice channel are listed too.
- To list the users of another voice channel, or to use your own separator, use [`$voiceMembers[]`](./voiceMembersComplex.md).
- To only count them, use [`$voiceUserCount`](./voiceUserCount.md).
```
