# $channelInvites
Lists the invites to a channel, one property per invite, separated by the separator.

## Syntax
```
$channelInvites[Channel ID;(Property;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to list the invites of. Leave it empty to use the current channel.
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
The function returns nothing when the channel has no invites. The values are always in the same order, so lists of different properties line up: the first `uses` value belongs to the first `code`, and so on.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

## Example
```
$nomention
Invites: $channelInvites[$mentionedChannels[1]]
Uses: $channelInvites[$mentionedChannels[1];uses]
Max uses: $channelInvites[$mentionedChannels[1];maxUses]
Links:
$channelInvites[$mentionedChannels[1];url;
]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#welcome>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Invites: a1B2c3D, xY9zW8vU7t
    Uses: 0, 0
    Max uses: 10, 0
    Links:
    https://discord.gg/a1B2c3D
    https://discord.gg/xY9zW8vU7t
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

```admonish tip
To list the invites of the whole server, use [`$serverInvites[]`](./serverInvites.md).
```
