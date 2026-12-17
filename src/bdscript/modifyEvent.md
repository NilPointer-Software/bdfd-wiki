# $modifyEvent
Edits a scheduled event in the current server: its name, time, place, description or cover image. It can also start, end or cancel the event.

## Syntax
```
$modifyEvent[Event ID;(Name;Start;End;Type;Channel ID/Location;Description;Status;Image URL)]
```

```admonish tip
You can use `!unchanged` as an argument to leave the setting as-is.
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`: The ID of the event to edit.
- `Name` `(Type: String || Flag: Vacantable)`: The new name, from 1 to 100 characters. Leave it empty to keep the current name.
- `Start` `(Type: String || Flag: Vacantable)`: The new start time. Leave it empty to keep the current one.
- `End` `(Type: String || Flag: Vacantable)`: The new end time. Leave it empty to keep the current one.
- `Type` `(Type: Enum || Flag: Vacantable)`: The new type: `voice`, `stage` or `external`. Leave it empty to keep the current type. When you change it, also give `Channel ID/Location` for the new type.
- `Channel ID/Location` `(Type: String || Flag: Vacantable)`: The new channel ID (`voice` and `stage` events) or location (`external` events, up to 100 characters). Leave it empty to keep the current one.
- `Description` `(Type: String || Flag: Vacantable)`: The new description, up to 1000 characters. **Leaving it empty removes the description.**
- `Status` `(Type: Enum || Flag: Vacantable)`: Changes the event's status:
  - `active` - Starts the event.
  - `completed` - Ends an active event.
  - `canceled` - Cancels an event that hasn't started.
- `Image URL` `(Type: URL || Flag: Vacantable)`: A link to the new cover image (PNG, JPEG, GIF or WebP). **Leaving it empty removes the image.**

Times take a Unix timestamp in seconds or an RFC 3339 date, the same as in [`$createEvent[]`](./createEvent.md).

```admonish warning title="Empty Description and Image"
Unlike the other fields, an empty `Description` or `Image URL` removes it from the event. To change a later field, such as `Status`, without touching them, use `!unchanged`, or leave the arguments out when nothing comes after them:
- `$modifyEvent[ID;;;;;;!unchanged;active]` starts the event and keeps its description.
- `$modifyEvent[ID;;;;;;;active]` starts the event and removes its description.
```

```admonish info
- Discord only allows some status changes: a scheduled event can become `active` or `canceled`, and an active event can become `completed`. Other changes return an error.
- When `Type` is changed to `external`, the event needs an end time, either one it already has or a new `End`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageevents`

## Example
Renames an event and moves it by one day. The event ID is given after the command:

```
$nomention
$modifyEvent[$message[1];Movie Night (moved);2027-01-16T20:00:00Z;2027-01-16T22:00:00Z]
Moved **$eventData[$message[1];name]** to <t:$eventData[$message[1];startTime]:F>.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582895225121280221
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Moved <b>Movie Night (moved)</b> to <div class="discord-time-mark">Saturday, January 16, 2027 8:00 PM</div>.
```

Starts the event and keeps its description:

```
$nomention
$modifyEvent[$message[1];;;;;;!unchanged;active]
The event has started! Status: $eventData[$message[1];status]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582895225121280221
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The event has started! Status: active
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) and [`$eventData[]`](./eventData.md) work?
```
