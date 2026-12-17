# $eventUsers
Returns the IDs of the users who are interested in a scheduled event of the current server.

## Syntax
```
$eventUsers[Event ID;(Separator;Limit)]
```

### Parameters
- `Event ID` `(Type: Snowflake || Flag: Required)`: The ID of the event.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the IDs. Defaults to `, ` (a comma and a space).
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many users to return, from `1` to `100`. Defaults to `100`.

```admonish note
- The function returns nothing when nobody is interested in the event.
- At most 100 users are returned. [`$eventData[ID;userCount]`](./eventData.md) gives the total number of interested users.
- Bots can't mark themselves as interested, so an event a bot creates starts with no interested users.
```

## Example
Mentions up to 10 interested users. The separator `>, <@` turns the list of IDs into mentions. The event ID is given after the command:

```
$nomention
$var[users;$eventUsers[$message[1];>, <@;10]]
$if[$var[users]==]
Nobody is interested in this event yet.
$else
Interested: <@$var[users]>
$endif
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
    Nobody is interested in this event yet.
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$if`](./if.md) and [`$message[]`](./messageComplex.md) work?
```
