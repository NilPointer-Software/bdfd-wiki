# $voiceUserCount
Returns how many users are in the current voice channel. Use it in the text chat of a voice or stage channel.

## Syntax
```
$voiceUserCount
```

## Example
```
$nomention
Number of users here: $voiceUserCount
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
    Number of users here: 1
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
    ❌ Function <code>$voiceUserCount</code> at <code>2:38</code> returned an error: This is not a voice or stage channel
```
~~~

```admonish tip
- Bots in the voice channel are counted too.
- To count the users of another voice channel, use [`$voiceUserCount[]`](./voiceUserCountComplex.md).
- To get their IDs, use [`$voiceMembers`](./voiceMembers.md).
- To get the channel's user limit, use [`$voiceUserLimit[]`](./voiceUserLimit.md).
```
