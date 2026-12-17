# $inviteToSpeak
Invites a listener in a stage channel to speak.

## Syntax
```
$inviteToSpeak[User ID;(Channel ID)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to invite. They must be listening in a stage channel.
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: The stage channel the member is in. Defaults to the channel they are in.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `voicemute`

```admonish warning title="Community Servers Only"
Discord only allows stage channels in Community servers.
```

## Example
```
$nomention
$inviteToSpeak[$mentioned[1]]
Invited $username[$mentioned[1]] to speak.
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
    Invited Kuba to speak.
```

```admonish question title="What is this?"
How [`$mentioned[]`](./mentioned.md) and [`$username[]`](./username.md) work?
```

~~~admonish note
If the member isn't in a voice channel, or is in a normal voice channel, the function returns an error:

```discord yaml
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
    ❌ Function <code>$inviteToSpeak</code> at <code>2:29</code> returned an error: The user isn't in a stage channel
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    ⬆️ Not in voice, ⬇️ in the Lounge voice channel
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
    ❌ Function <code>$inviteToSpeak</code> at <code>2:29</code> returned an error: This is not a stage channel
```
~~~

```admonish warning
Discord can only invite members who are already in the stage channel. If you give the ID of a stage channel the member isn't in, the function returns an error starting with `Could not invite the user to speak`. The ID of a voice or text channel returns `This is not a stage channel`.
```

```admonish tip
- Use [`$voiceChannelID[]`](./voiceChannelIDComplex.md) to check which channel a member is in first.
- To stop a speaker from talking, use [`$serverMute[]`](./serverMute.md).
```
