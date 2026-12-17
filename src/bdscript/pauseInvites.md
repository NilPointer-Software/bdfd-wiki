# $pauseInvites
Pauses the invites of a server for a while, the same as **Pause Invites** in the server's **Security Actions** on Discord. While invites are paused, new members can't join the server with an invite link. Use it to stop a raid.

## Syntax
```
$pauseInvites[Duration;(Guild ID)]
```

### Parameters
- `Duration` `(Type: Duration || Flag: Emptiable)`: How long to pause invites for, such as `30m`, `2h` or `1d`. A number without a unit is in seconds. At most 24 hours. Leave it empty or use `0` to resume invites right away.
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: The server to pause invites in. Defaults to the current server. The bot must be in that server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
Pause invites, then open them again:

```
$nomention
$pauseInvites[$message]
Invites are paused until <t:$serverData[;invitesPausedUntil]:f>.
```

```
$nomention
$pauseInvites[]
Invites are open again.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !pause 2h
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Invites are paused until December 17, 2026 12:43 AM.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !resume
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Invites are open again.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$serverData[]`](./serverData.md) work?
```

```admonish info
- Pausing again replaces the previous end time; it doesn't add to it. Pausing invites doesn't change paused direct messages (see [`$pauseDMs[]`](./pauseDMs.md)).
- When invites are paused or resumed, Discord posts a notice in the server's safety notifications channel, if one is set.
- Use [`$serverData[;invitesPausedUntil]`](./serverData.md) to check whether invites are paused. It returns the Unix timestamp when they resume, or nothing when they aren't paused.
```

~~~admonish fail title="It's important!"
A duration longer than 24 hours, or a negative one, returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !pause 2d
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$pauseInvites</code> at <code>2:23</code> returned an error: The duration must be between 0 and 24 hours
```
~~~

## Related Functions
- [`$pauseDMs[]`](./pauseDMs.md)
- [`$serverData[]`](./serverData.md)
