# $deleteEvent
Deletes a scheduled event from the current server.

## Syntax
```
$deleteEvent[Event ID]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`: The ID of the event to delete.

```admonish tip
To keep the event in the server's history instead of removing it, cancel or end it with [`$modifyEvent[]`](./modifyEvent.md) and the `canceled` or `completed` status.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageevents`

## Example
The event ID is given after the command:

```
$nomention
$deleteEvent[$message[1]]
The event was deleted.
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
    The event was deleted.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
