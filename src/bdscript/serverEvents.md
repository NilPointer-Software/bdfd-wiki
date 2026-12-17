# $serverEvents
Returns the IDs of the current server's scheduled events.

## Syntax
```
$serverEvents[Separator]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The text put between the IDs. Leave it empty to use `, ` (a comma and a space).

```admonish note
The function returns nothing when the server has no scheduled events.
```

## Example
```
$nomention
Scheduled events: $serverEvents[]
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
    Scheduled events: 1582896746424565780, 1582896753256964187
```

```admonish tip
Use [`$eventData[]`](./eventData.md) to get the name, time or status of each event, and [`$textSplit[]`](./textSplit.md) to go through the list one ID at a time.
```
