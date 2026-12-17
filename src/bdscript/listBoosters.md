# $listBoosters
Returns the IDs of the members boosting the current server, separated by `, `. Returns nothing when nobody is boosting.

## Syntax
```
$listBoosters
```

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
```
$nomention
$if[$listBoosters==]
Nobody is boosting this server yet.
$else
Thank you to our boosters: $listBoosters[;, ;mention]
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
    Nobody is boosting this server yet.
```

```admonish note
The IDs are sorted from the oldest account to the newest.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md) and [`$listBoosters[]`](./listBoostersComplex.md) work?
```

## Related Functions
- [`$listBoosters[]`](./listBoostersComplex.md): choose the server, the separator, and whether to return IDs, mentions or usernames.
- [`$isBooster[]`](./isBooster.md): whether a member is boosting the server.
