# $createInvite
Creates an invite to a channel and returns its link.

## Syntax
```
$createInvite[Channel ID;(Max age;Max uses;Temporary;Unique)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel the invite leads to. Leave it empty to use the current channel.
- `Max age` `(Type: Duration || Flag: Vacantable)`: How long the invite stays valid (e.g. `30m`, `12h`, `7d`). A plain number is read as seconds. `0` makes an invite that never expires. Defaults to `1d`.
- `Max uses` `(Type: Integer || Flag: Vacantable)`: How many times the invite can be used, from `0` to `100`. Defaults to `0`, which means unlimited.
- `Temporary` `(Type: Bool || Flag: Vacantable)`: If `yes`, members who joined with this invite are kicked when they disconnect, unless they were given a role in the meantime. Defaults to `no`.
- `Unique` `(Type: Bool || Flag: Vacantable)`: If `yes`, a new invite is always created. If `no` (the default), Discord may return an existing invite with the same settings instead of creating a new one.

```admonish warning title="Limit"
Discord allows a max age of up to 7 days and up to 100 max uses. Larger values return an error.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `createinstantinvite`

## Example
```
$nomention
Here is your one-time invite: $createInvite[;1h;1;no;yes]
```

``` discord yaml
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
    Here is your one-time invite: https://discord.gg/a1B2c3D
```

```admonish tip
Use [`$deleteInvite[]`](./deleteInvite.md) to revoke an invite, and [`$channelInvites[]`](./channelInvites.md) or [`$serverInvites[]`](./serverInvites.md) to list the existing ones.
```
