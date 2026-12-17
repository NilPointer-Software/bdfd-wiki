# $eventData
Returns one property of a scheduled event in the current server, such as its name, start time, status or number of interested members.

## Syntax
```
$eventData[Event ID;Property]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`: The ID of the event. It must be an event of the current server.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. See the table below.

### Properties
Properties that aren't set (no description, no end time, no image) return nothing. Times are Unix timestamps in seconds, which you can show with `<t:timestamp:F>`.

| Property | Returns |
| --- | --- |
| `name` | The event's name. |
| `description` | The event's description. |
| `startTime` | When the event starts. |
| `endTime` | When the event ends. |
| `status` | `scheduled`, `active`, `completed` or `canceled`. |
| `type` | `voice`, `stage` or `external`. |
| `channelID` | The ID of the event's voice or stage channel. Empty for `external` events. |
| `location` | The location of an `external` event. Empty for other types. |
| `creatorID` | The ID of the user who created the event. |
| `userCount` | How many users are interested in the event. |
| `image` | A link to the event's cover image. Use it in [`$image[]`](./image.md) or [`$thumbnail[]`](./thumbnail.md): sent as plain text, the bot uploads the picture as a file and only `?size=1024` stays in the message. |
| `url` | A link to the event, which opens it in Discord. |

## Example
The event ID is given after the command:

```
$nomention
**$eventData[$message[1];name]** ($eventData[$message[1];status])
Where: $eventData[$message[1];location]
Starts: <t:$eventData[$message[1];startTime]:F>
Interested: $eventData[$message[1];userCount]
$eventData[$message[1];url]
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
    <b>Movie Night</b> (scheduled)
    Where: Cinema channel
    Starts: <div class="discord-time-mark">Friday, January 15, 2027 8:00 PM</div>
    Interested: 0
    https://discord.com/events/566363823137882154/1582895225121280221
```

```admonish note
Each `$eventData[]` call asks Discord for the event, and Discord only allows a few of these requests in a short time. A command that reads many properties of the same event can take several seconds to reply.
```

```admonish tip
[`$serverEvents[]`](./serverEvents.md) lists the IDs of the server's events, and [`$eventUsers[]`](./eventUsers.md) lists who is interested in one.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
