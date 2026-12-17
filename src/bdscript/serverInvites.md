# $serverInvites
Lists the invites of a server, one property per invite, separated by the separator.

## Syntax
```
$serverInvites[Guild ID;(Property;Separator)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to list the invites of. Leave it empty to use the current server. The bot must be in that server.
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return for each invite. Defaults to `code`. Invite properties:
  - `code` - The invite code (e.g. `a1B2c3D`).
  - `url` - The invite link (e.g. `https://discord.gg/a1B2c3D`).
  - `uses` - How many times the invite has been used.
  - `maxUses` - How many times the invite can be used. `0` means unlimited.
  - `maxAge` - How long the invite is valid after it was created, in seconds. `0` means it never expires.
  - `inviterID` - The ID of the user who created the invite.
  - `channelID` - The ID of the channel the invite leads to.
  - `temporary` - `true` if members who joined with the invite are kicked when they disconnect, otherwise `false`.
  - `createdAt` - When the invite was created, as a Unix timestamp in seconds.
  - `expiresAt` - When the invite expires, as a Unix timestamp in seconds. Empty for invites that never expire.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the values. Defaults to `, `.

```admonish note
The function returns nothing when the server has no invites. The values are always in the same order, so lists of different properties line up: the first `channelID` value belongs to the first `code`, and so on.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
Server invites: $serverInvites[]
Channels: $serverInvites[;channelID]
Expire at: $serverInvites[;expiresAt; | ]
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
    Server invites: a1B2c3D
    Channels: 566370477967147018
    Expire at: 1797463385
```

```admonish tip
To list the invites of one channel, use [`$channelInvites[]`](./channelInvites.md). Timestamps can be shown as dates with Discord's timestamp format, e.g. `<t:1797463385:f>`.
```
