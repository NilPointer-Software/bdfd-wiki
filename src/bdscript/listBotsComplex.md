# $listBots[]
Returns the bots in a server, separated by the separator you choose, as IDs, mentions or usernames.

## Syntax
```
$listBots[Guild ID;(Separator;Return)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the bots of. Leave it empty to use the current server. The bot must be in that server.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the bots. Defaults to `, `. At most 100 characters.
- `Return` `(Type: Enum || Flag: Vacantable)`: What to return for each bot. Defaults to `id`.
  - `id`: the bot's user ID.
  - `mention`: a mention of the bot, such as `<@1009018156494368798>`.
  - `username`: the bot's username.

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the function returns an error.

## Example
```
$nomention
Bot names: $listBots[;, ;username]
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
    Bot names: Donate Bot, Mizan bot, LudoRG, BDFD Support
```

```admonish note
The bots are sorted from the oldest account to the newest. The bot running the command is included.
```

```admonish warning
The function works in servers with fewer than 10,000 members. In bigger servers it returns an error.
```

## Related Functions
- [`$botCount[]`](./botCountComplex.md): how many bots are in a server.
- [`$listBoosters[]`](./listBoostersComplex.md) and [`$listTimedOut[]`](./listTimedOutComplex.md): list other kinds of members.
