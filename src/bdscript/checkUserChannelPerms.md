# $checkUserChannelPerms
Returns `true` if a member has all of the provided permissions in a channel, otherwise `false`. Unlike [`$checkUserPerms[]`](./checkUserPerms.md), it takes the channel's permission overwrites into account.

## Syntax
```
$checkUserChannelPerms[Channel ID;User ID;Permissions;...]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel to check.
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: The member to check. Leave it empty to use the author of the command.
- `Permissions` `(Type: Permission || Flag: Required)`: The [permissions](../resources/permissions.md) to check for. Separate permissions using `;`.

```admonish note
- The server owner and members with the `admin` permission always get `true`.
- For a thread, it checks the thread's parent channel.
- Timeouts aren't taken into account. A timed out member can still get `true`; check timeouts with [`$isTimedOut[]`](./isTimedOut.md).
```

```admonish warning
It checks each permission on its own and doesn't apply Discord's implicit rules:
- Without `readmessages`, Discord gives no other permission in the channel.
- Without `sendmessages`, Discord gives none of `attachfiles`, `embedlinks`, `mentioneveryone` and `tts`.

So it can return `true` for `sendmessages` when the member is denied `readmessages`. Check the "parent" permission too, for example `readmessages` together with `sendmessages`.
```

```admonish fail title="It's important!"
- The user must be a member of the channel's server. Otherwise it returns an error:
  `Member not found`
- The channel must be in a server the bot is in. Otherwise it returns an error:
  `The bot is not in that server`
```

## Example
```
$nomention
$if[$checkUserChannelPerms[$mentionedChannels[1];$mentioned[1];sendmessages]==true]
$username[$mentioned[1]] can send messages in <#$mentionedChannels[1]>.
$else
$username[$mentioned[1]] can't send messages in <#$mentionedChannels[1]>.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#announcements> <@Kuba>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba can't send messages in <#announcements>.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#chat> <@Kuba>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba can send messages in <#chat>.
```

### Checking the Author
```
$nomention
Can you attach files here? $checkUserChannelPerms[$channelID;;attachfiles]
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
    Can you attach files here? true
```

```admonish question title="What is this?"
- How [`$mentionedChannels[]`](./mentionedChannels.md) works?
- How [`$mentioned[]`](./mentioned.md) works?
- How [`$username[]`](./usernameComplex.md) works?
- How [`$channelID`](./channelID.md) works?
```

## Related Functions
- [`$checkUserPerms[]`](./checkUserPerms.md)
- [`$checkChannelPerms[]`](./checkChannelPerms.md)
- [`$channelPerms[]`](./channelPerms.md)
