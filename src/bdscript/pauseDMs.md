# $pauseDMs
Pauses direct messages between the members of a server for a while, the same as **Pause DMs** in the server's **Security Actions** on Discord. Use it to stop DM spam during a raid.

## Syntax
```
$pauseDMs[Duration;(Guild ID)]
```

### Parameters
- `Duration` `(Type: Duration || Flag: Emptiable)`: How long to pause direct messages for, such as `30m`, `2h` or `1d`. A number without a unit is in seconds. At most 24 hours. Leave it empty or use `0` to allow them again right away.
- `Guild ID` `(Type: Snowflake || Flag: Vacantable)`: The server to pause direct messages in. Defaults to the current server. The bot must be in that server.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
Pause direct messages, then allow them again:

```
$nomention
$pauseDMs[$message]
DMs between members are paused until <t:$serverData[;dmsPausedUntil]:f>.
```

```
$nomention
$pauseDMs[0]
DMs between members are allowed again.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !pausedms 30m
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    DMs between members are paused until December 16, 2026 11:16 PM.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !resumedms
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    DMs between members are allowed again.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$serverData[]`](./serverData.md) work?
```

```admonish info
- Pausing again replaces the previous end time; it doesn't add to it. Pausing direct messages doesn't change paused invites (see [`$pauseInvites[]`](./pauseInvites.md)).
- When direct messages are paused or allowed again, Discord posts a notice in the server's safety notifications channel, if one is set.
- Use [`$serverData[;dmsPausedUntil]`](./serverData.md) to check whether direct messages are paused. It returns the Unix timestamp when they're allowed again, or nothing when they aren't paused.
```

~~~admonish fail title="It's important!"
A duration longer than 24 hours, or a negative one, returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !pausedms 25h
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$pauseDMs</code> at <code>2:19</code> returned an error: The duration must be between 0 and 24 hours
```
~~~

## Related Functions
- [`$pauseInvites[]`](./pauseInvites.md)
- [`$serverData[]`](./serverData.md)
