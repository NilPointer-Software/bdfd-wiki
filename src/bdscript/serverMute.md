# $serverMute
Server mutes or unmutes a member in voice channels. A server muted member can't speak in any voice channel of the server until they are unmuted.

## Syntax
```
$serverMute[User ID;(Mute)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to mute or unmute. They must be in a voice channel of the current server.
- `Mute` `(Type: Bool || Flag: Vacantable)`: `yes` to server mute the member, `no` to unmute them. Defaults to `yes`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicemute`

The function doesn't check the permissions of the member who runs the command, so guard the command with [`$onlyPerms[]`](./onlyPerms.md) like the examples do.

## Example
```
$nomention
$onlyPerms[voicemute;You need the Mute Members permission.]
$serverMute[$mentioned[1]]
$username[$mentioned[1]] is now server muted.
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
    Kuba is now server muted.
```

### Unmuting
```
$nomention
$onlyPerms[voicemute;You need the Mute Members permission.]
$serverMute[$mentioned[1];no]
$username[$mentioned[1]] is no longer server muted.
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
    Kuba is no longer server muted.
```

```admonish question title="What is this?"
How [`$onlyPerms[]`](./onlyPerms.md), [`$mentioned[]`](./mentioned.md) and [`$username[]`](./username.md) work?
```

When the member isn't connected to voice, Discord refuses the change and the function returns an error:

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
    ❌ Function <code>$serverMute</code> at <code>3:26</code> returned an error: Could not change the member's server mute. They must be in a voice channel, and the bot needs the Mute Members permission. Discord said: Target user is not connected to voice.
```

```admonish warning
A server mute stays on after the member leaves voice. A member who left while server muted can only be unmuted once they join a voice channel again.
```

```admonish tip
Use [`$voiceChannelID[]`](./voiceChannelIDComplex.md) to check whether a member is in a voice channel first, and [`$serverDeafen[]`](./serverDeafen.md) to stop them from hearing others.
```
