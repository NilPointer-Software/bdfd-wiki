# $createEvent
Creates a scheduled event in the current server. The event appears in the server's Events list, where members can mark themselves as interested.

## Syntax
```
$createEvent[Name;Start;End;Type;Channel ID/Location;(Description;Image URL;Return ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The event's name, from 1 to 100 characters.
- `Start` `(Type: String || Flag: Required)`: When the event starts. Must be in the future.
- `End` `(Type: String || Flag: Emptiable)`: When the event ends. Must be after the start. Required for `external` events, optional for `voice` and `stage` events.
- `Type` `(Type: Enum || Flag: Required)`: Where the event takes place:
  - `voice` - In a voice channel of the server.
  - `stage` - In a stage channel of the server.
  - `external` - Somewhere else, described by a location.
- `Channel ID/Location` `(Type: String || Flag: Required)`: For `voice` and `stage` events, the ID of the channel in this server. For `external` events, the location shown to members (a place, a link, a game name), up to 100 characters.
- `Description` `(Type: String || Flag: Vacantable)`: The event's description, up to 1000 characters.
- `Image URL` `(Type: URL || Flag: Vacantable)`: A link to the event's cover image. PNG, JPEG, GIF and WebP images are supported.
- `Return ID` `(Type: Bool || Flag: Vacantable)`: If set to `yes`, returns the ID of the new event. Defaults to `no`.

```admonish info title="Times"
`Start` and `End` take either a Unix timestamp in seconds (e.g. `1800043200`, which you can build with [`$getTimestamp`](./getTimestamp.md)) or an [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) date such as `2027-01-15T20:00:00Z` or `2027-01-15T21:00:00+01:00`.
```

```admonish warning title="Channel Types"
- `voice` events need a voice channel and `stage` events need a stage channel. Stage channels are only available in Community servers.
- The channel must be in the same server as the command.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageevents`

## Example
An event outside Discord that starts in 24 hours and lasts 2 hours, with a description and a cover image:

```
$nomention
Created the event $createEvent[Movie Night;$sum[$getTimestamp;86400];$sum[$getTimestamp;93600];external;Cinema channel;Grab some snacks and join us!;https://cdn.discordapp.com/embed/avatars/0.png;yes]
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
    Created the event 1582894715542573106
```

A voice channel event with a fixed start date and no end time. The channel ID is given after the command:

```
$nomention
$createEvent[Game Night;2027-01-15T20:00:00Z;;voice;$message[1]]
Game Night is scheduled in <#$message[1]>.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582894740720979978
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Game Night is scheduled in <#game-night>.
```

```admonish tip
Keep the returned ID, for example in a server variable, to change the event later with [`$modifyEvent[]`](./modifyEvent.md), read it with [`$eventData[]`](./eventData.md) or delete it with [`$deleteEvent[]`](./deleteEvent.md). [`$serverEvents[]`](./serverEvents.md) lists the IDs of all events in the server.
```

```admonish question title="What is this?"
How [`$sum[]`](./sum.md), [`$getTimestamp`](./getTimestamp.md) and [`$message[]`](./messageComplex.md) work?
```
