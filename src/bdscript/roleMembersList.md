# $roleMembersList
Returns the members that have a role, separated by the separator you choose, as IDs, mentions or usernames.

## Syntax
```
$roleMembersList[Role ID;(Separator;Return)]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`: The role to list the members of. It must be a role in the current server. The server ID (the ID of the everyone role) lists every member.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the members. Defaults to `, `.
- `Return` `(Type: Enum || Flag: Optional)`: What to return for each member. Defaults to `id`.
  - `id`: the member's user ID.
  - `mention`: a mention of the member, such as `<@390515191819010058>`.
  - `username`: the member's username.

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, the list only has the members the bot happens to have seen, so it is usually incomplete.

## Example
```
$nomention
Members with $roleName[$message]: $roleMembersList[$message;, ;username]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1574623316679852133
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Members with Admin: Kuba, BDFD Support
```

One member ID per line:

```
$nomention
$roleMembersList[$message;
]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1574623316679852133
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    390515191819010058
    1009018156494368798
```

```admonish note
The members are sorted from the oldest account to the newest. Square brackets in usernames are replaced with `⦍` and `⦐`, so they don't break your code.
```

```admonish warning
In servers with more than 10,000 members, only part of the members are checked, so the list can be incomplete.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$roleName[]`](./roleName.md) work?
```
