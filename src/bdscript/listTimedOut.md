# $listTimedOut
Returns the IDs of the members whose [timeout](./timeout.md) is still running in the current server, separated by `, `. Returns nothing when nobody is timed out.

## Syntax
```
$listTimedOut
```

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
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
The IDs are sorted from the oldest account to the newest.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish note
Timeouts that ran out are never listed.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md) and [`$listTimedOut[]`](./listTimedOutComplex.md) work?
```

## Related Functions
- [`$listTimedOut[]`](./listTimedOutComplex.md): choose the server, the separator, and whether to return IDs, mentions or usernames.
- [`$timeout[]`](./timeout.md) and [`$untimeout[]`](./untimeout.md): time a member out and remove it.
