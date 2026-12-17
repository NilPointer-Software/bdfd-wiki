# $deleteChannelPerms
Removes a user's or role's permission overwrite from a channel entirely. Afterwards, that user or role gets the permissions from their server roles and the channel's other overwrites again, as if the overwrite had never been set.

## Syntax
```
$deleteChannelPerms[Channel ID;User/Role ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel to remove the overwrite from. Leave it empty to use the current channel.
- `User/Role ID` `(Type: Snowflake || Flag: Required)`: The user or role whose overwrite is removed. Use [`$guildID`](./guildID.md) for *@everyone*.

```admonish tip
[`$editChannelPerms[]`](./editChannelPerms.md) changes single permissions in an overwrite. This function removes the whole overwrite, which has the same effect as setting every permission in it back to neutral (`/`). An overwrite with only neutral permissions still exists, though, and is listed by [`$channelData[]`](./channelData.md)'s `permissionOverwrites`.
```

```admonish note
Removing an overwrite that doesn't exist does nothing and doesn't return an error.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageroles`

## Example
```
$nomention
$deleteChannelPerms[$mentionedChannels[1];$mentionedRoles[1]]
✅ Removed the permission overwrite of <@&$mentionedRoles[1]> from <#$mentionedChannels[1]>.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#locked> <@&Muted>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ✅ Removed the permission overwrite of <@&Muted> from <#locked>.
```

### Unlocking a Channel
Removing the *@everyone* overwrite undoes a lock made with [`$editChannelPerms[]`](./editChannelPerms.md), along with anything else that overwrite changed.
```
$nomention
$deleteChannelPerms[$mentionedChannels[1];$guildID]
🔓 <#$mentionedChannels[1]> now uses the server's default permissions again.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#locked>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    🔓 <#locked> now uses the server's default permissions again.
```

```admonish question title="What is this?"
- How [`$mentionedChannels[]`](./mentionedChannels.md) works?
- How [`$mentionedRoles[]`](./mentionedRoles.md) works?
- How [`$guildID`](./guildID.md) works?
```

## Related Functions
- [`$editChannelPerms[]`](./editChannelPerms.md)
- [`$channelPerms[]`](./channelPerms.md)
- [`$channelData[]`](./channelData.md)
