# $serverDeafen
Server deafens or undeafens a member in voice channels. A server deafened member can't hear anyone in any voice channel of the server until they are undeafened.

## Syntax
```
$serverDeafen[User ID;(Deafen)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to deafen or undeafen. They must be in a voice channel of the current server.
- `Deafen` `(Type: Bool || Flag: Vacantable)`: `yes` to server deafen the member, `no` to undeafen them. Defaults to `yes`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicedeafen`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the examples do.

## Example
```
$nomention
$onlyPerms[voicedeafen;You need the Deafen Members permission.]
$serverDeafen[$mentioned[1]]
$username[$mentioned[1]] is now server deafened.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example @Kuba
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba is now server deafened.
```

### Undeafening
```
$nomention
$onlyPerms[voicedeafen;You need the Deafen Members permission.]
$serverDeafen[$mentioned[1];no]
$username[$mentioned[1]] is no longer server deafened.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example @Kuba
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba is no longer server deafened.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md), [`$mentioned[]`](./mentioned.md) and [`$username[]`](./username.md) work?
```

When the member isn't connected to voice, Discord refuses the change and the function returns an error. Here the undeafen command ran after the member had left voice:

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example @Kuba
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$serverDeafen</code> at <code>3:31</code> returned an error: Could not change the member's server deafen. They must be in a voice channel, and the bot needs the Deafen Members permission. Discord said: Target user is not connected to voice.
```

```admonish warning
A server deafen stays on after the member leaves voice. A member who left while server deafened can only be undeafened once they join a voice channel again.
```

```admonish tip
Use [`$serverMute[]`](./serverMute.md) to only stop a member from speaking.
```
