# $listBans[]
Returns the users banned in a server, separated by the given separator.

## Syntax
```
$listBans[Guild ID;(Separator;Return)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the bans of. Leave it empty to use the current server. The bot must be in that server.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the users, at most 100 characters. Defaults to `, `.
- `Return` `(Type: Enum || Flag: Vacantable)`: What to return for each user. Defaults to `id`.
  - `id` - The user's ID.
  - `mention` - The user's mention.
  - `username` - The user's username.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `ban`

## Example
```
$nomention
Banned users:
$listBans[;
;username]

Mentions: $listBans[$guildID;, ;mention]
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
    Banned users:
    spammer123
    raider456
    Mentions: <@1010101010101010101>, <@1020202020202020202>
```

```admonish note
The users are sorted from the oldest account to the newest. Square brackets in usernames are replaced with `⦍` and `⦐`, so they don't break your code. The function returns nothing when no one is banned.
```

```admonish warning
The function works in servers with fewer than 10,000 bans. In bigger servers it returns an error.
```

```admonish question title="What is this?"
How [`$guildID`](./guildID.md) works?
```
