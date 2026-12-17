# $listTimedOut[]
Returns the members whose [timeout](./timeout.md) is still running in a server, separated by the separator you choose, as IDs, mentions or usernames. Returns nothing when nobody is timed out.

## Syntax
```
$listTimedOut[Guild ID;(Separator;Return)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the timed out members of. Leave it empty to use the current server. The bot must be in that server.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the members. Defaults to `, `. At most 100 characters. It can be a new line.
- `Return` `(Type: Enum || Flag: Vacantable)`: What to return for each member. Defaults to `id`.
  - `id`: the member's user ID.
  - `mention`: a mention of the member, such as `<@390515191819010058>`.
  - `username`: the member's username (not their server nickname).

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
Lists the usernames of the timed out members, one per line:

```
$nomention
$if[$listTimedOut==]
Nobody is timed out right now.
$else
Timed out: $listTimedOut[;
;username]
$endif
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
    Nobody is timed out right now.
```

```admonish note
The members are sorted from the oldest account to the newest.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish note
Timeouts that ran out are never listed.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md) and [`$listTimedOut`](./listTimedOut.md) work?
```

## Related Functions
- [`$timeout[]`](./timeout.md) and [`$untimeout[]`](./untimeout.md): time a member out and remove it.
- [`$listBoosters[]`](./listBoostersComplex.md) and [`$listBots[]`](./listBotsComplex.md): list other kinds of members.
