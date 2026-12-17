# $disconnectMember
Disconnects a member from the voice channel they are in.

## Syntax
```
$disconnectMember[User ID]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to disconnect.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `movemembers`

## Example
```
$nomention
$onlyIf[$voiceChannelID!=;You aren't in a voice channel.]
$disconnectMember[$authorID]
Disconnected you from voice.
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
    Disconnected you from voice.
```

```admonish question title="What is this?"
How [`$onlyIf[]`](./onlyIf.md) and [`$voiceChannelID`](./voiceChannelID.md) work?
```

```admonish note
Disconnecting a member who isn't in a voice channel doesn't return an error. It does nothing.
```

```admonish tip
To move a member to another voice channel instead, use [`$moveMember[]`](./moveMember.md).
```
