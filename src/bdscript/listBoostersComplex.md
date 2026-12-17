# $listBoosters[]
Returns the members boosting a server, separated by the separator you choose, as IDs, mentions or usernames. Returns nothing when nobody is boosting.

## Syntax
```
$listBoosters[Guild ID;(Separator;Return)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the boosters of. Leave it empty to use the current server. The bot must be in that server.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the members. Defaults to `, `. At most 100 characters.
- `Return` `(Type: Enum || Flag: Vacantable)`: What to return for each member. Defaults to `id`.
  - `id`: the member's user ID.
  - `mention`: a mention of the member, such as `<@390515191819010058>`.
  - `username`: the member's username (not their server nickname).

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

When the server has boosters, the bot replies with the `$else` line instead, for example `Thank you to our boosters: @Kuba, @Chilli`.

```admonish note
The members are sorted from the oldest account to the newest.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md) and [`$listBoosters`](./listBoosters.md) work?
```

## Related Functions
- [`$isBooster[]`](./isBooster.md): whether a member is boosting the server.
- [`$boosterRoleID[]`](./boosterRoleIDComplex.md): the server's booster role.
