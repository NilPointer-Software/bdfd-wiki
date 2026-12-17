# $voiceChannelID[]
Returns the ID of the voice or stage channel the given user is in. Returns nothing if they aren't in one.

## Syntax
```
$voiceChannelID[User ID]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: The user to check. If left empty, the command author is checked.

## Example
```
$nomention
$if[$voiceChannelID[$mentioned[1]]==]
$username[$mentioned[1]] isn't in a voice channel.
$else
$username[$mentioned[1]] is in <#$voiceChannelID[$mentioned[1]]>.
$endif
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <@Kuba>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba is in <#Lounge>.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    ⬆️ In the Lounge voice channel, ⬇️ after leaving it
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <@Kuba>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba isn't in a voice channel.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md), [`$mentioned[]`](./mentioned.md) and [`$username[]`](./usernameComplex.md) work?
```

```admonish info
Only the voice channels of the current server are checked. This function only works in a server. Used in a DM, it returns an error.
```
