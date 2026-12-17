# $setBotStatus
Changes the bot's status (online, idle, do not disturb or invisible) and its activity, such as "Playing a game" or "Watching over the server". The change applies to every shard of the bot.

## Syntax
```
$setBotStatus[Status;(Activity type;Text;URL)]
```

### Parameters
- `Status` `(Type: Enum || Flag: Required)`: The bot's status:
  - `online`
  - `idle`
  - `dnd` - Do Not Disturb.
  - `invisible` - The bot shows as offline.
- `Activity type` `(Type: Enum || Flag: Vacantable)`: The kind of activity. Defaults to `playing` when `Text` is given.
  - `playing` - Shown as "Playing `Text`".
  - `streaming` - Shown as "Streaming `Text`".
  - `listening` - Shown as "Listening to `Text`".
  - `watching` - Shown as "Watching `Text`".
  - `competing` - Shown as "Competing in `Text`".
  - `custom` - Shows `Text` on its own, as a custom status.
- `Text` `(Type: String || Flag: Vacantable)`: The activity's text, up to 128 characters. Leave both `Activity type` and `Text` empty to remove the activity. An `Activity type` without a `Text` returns an error.
- `URL` `(Type: String || Flag: Vacantable)`: The stream link, for the `streaming` activity only. Only Twitch and YouTube links work (`https://twitch.tv/...` or `https://youtube.com/...`, with or without `www.`); any other link, or a URL with another activity type, returns an error.

```admonish warning
- The status can be changed once every 12 seconds. A second change within that time returns an error that says how many seconds are left.
- The function doesn't work while a status is set in the app's [Status tab](../guides/introduction/botStatus.md) ("Enable bot presence" with at least one entry). Turn it off there to set the status from code.
- The status lasts until the bot restarts or reconnects to Discord. After that, the bot shows the status from the app's Status tab again (online with no activity by default).
```

## Example
```
$nomention
$setBotStatus[dnd;watching;over the server]
Status changed.
```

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
    Status changed.
```

The bot now shows as Do Not Disturb, with "Watching over the server" under its name.

Other examples:
- `$setBotStatus[online]` sets the bot online and removes its activity.
- `$setBotStatus[idle;custom;Taking a break]` shows "Taking a break" as a custom status.
- `$setBotStatus[online;streaming;Live coding;https://twitch.tv/example]` shows the bot as streaming, with a link to the stream.
