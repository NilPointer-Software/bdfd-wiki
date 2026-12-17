# $checkChannelPerms
Returns `true` if everyone (the *@everyone* role) has all of the provided permissions in the channel, otherwise `false`. Use it to check whether a channel is locked or hidden.

## Syntax
```
$checkChannelPerms[Channel ID;Permissions;...]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel to check.
- `Permissions` `(Type: Permission || Flag: Required)`: The [permissions](../resources/permissions.md) to check for. Separate permissions using `;`.

```admonish note
- It combines the *@everyone* role's server permissions with the channel's *@everyone* overwrite. Other roles and members aren't taken into account; use [`$checkUserChannelPerms[]`](./checkUserChannelPerms.md) for a member.
- For a thread, it checks the thread's parent channel.
```

```admonish warning
It checks each permission on its own and doesn't apply Discord's implicit rules:
- Without `readmessages`, Discord gives no other permission in the channel.
- Without `sendmessages`, Discord gives none of `attachfiles`, `embedlinks`, `mentioneveryone` and `tts`.

So it can return `true` for `sendmessages` in a channel where everyone is denied `readmessages`. Check the "parent" permission too, for example `readmessages` together with `sendmessages`.
```

```admonish fail title="It's important!"
The channel must be a server channel. Otherwise it returns an error:
`Channel is not a server channel`
```

## Example
```
$nomention
$if[$checkChannelPerms[$mentionedChannels[1];sendmessages]==true]
🔓 <#$mentionedChannels[1]> is unlocked.
$else
🔒 <#$mentionedChannels[1]> is locked.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#announcements>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    🔒 <#announcements> is locked.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#chat>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    🔓 <#chat> is unlocked.
```

### Hidden Channels
In this example, everyone is denied `readmessages` in the channel, so it's hidden. `sendmessages` still returns `true`, as explained above.
```
$nomention
Visible to everyone: $checkChannelPerms[$mentionedChannels[1];readmessages]
Everyone can send messages: $checkChannelPerms[$mentionedChannels[1];sendmessages]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#staff>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Visible to everyone: false
    Everyone can send messages: true
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

## Related Functions
- [`$checkUserChannelPerms[]`](./checkUserChannelPerms.md)
- [`$channelPerms[]`](./channelPerms.md)
- [`$editChannelPerms[]`](./editChannelPerms.md)
