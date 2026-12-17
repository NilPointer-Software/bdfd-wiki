# $channelPerms
Returns the permissions a role or member has in a channel, after the channel's permission overwrites.

## Syntax
```
$channelPerms[Channel ID;(Role/User ID;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel to check.
- `Role/User ID` `(Type: Snowflake || Flag: Vacantable)`: The role or member to return the permissions of. Leave it empty to use *@everyone*.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the permissions. Defaults to `, ` (a comma and a space).

```admonish note
- The permissions are returned in Discord's format, for example `SEND_MESSAGES` and `VIEW_CHANNEL`, not the lowercase names that functions such as [`$checkUserChannelPerms[]`](./checkUserChannelPerms.md) take.
- For a role, it returns what a member with only that role (and *@everyone*) would have.
- The server owner, members with the `admin` permission and roles with it get every permission.
- For a thread, it uses the thread's parent channel.
- Timeouts aren't taken into account.
```

```admonish warning
It works out each permission on its own and doesn't apply Discord's implicit rules:
- Without `VIEW_CHANNEL`, Discord gives no other permission in the channel.
- Without `SEND_MESSAGES`, Discord gives none of `ATTACH_FILES`, `EMBED_LINKS`, `MENTION_EVERYONE` and `SEND_TTS_MESSAGES`.

So the list can contain permissions that Discord won't let the role or member use, like in the example below. Check the "parent" permission too.
```

```admonish fail title="It's important!"
- An ID that is neither a role nor a member of the server returns an error:
  `Role or member not found`
- The channel must be in a server the bot is in. Otherwise it returns an error:
  `The bot is not in that server`
```

## Example
In this example, everyone is denied `sendmessages` in the channel, so `SEND_MESSAGES` isn't in the list. `ATTACH_FILES` and `EMBED_LINKS` still are, even though Discord doesn't let anyone use them without `SEND_MESSAGES`.
```
$nomention
Everyone can do this in <#$mentionedChannels[1]>:
$channelPerms[$mentionedChannels[1]]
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
    Everyone can do this in <#announcements>:
    CREATE_INSTANT_INVITE, ADD_REACTIONS, STREAM, VIEW_CHANNEL, SEND_TTS_MESSAGES, EMBED_LINKS, ATTACH_FILES, READ_MESSAGE_HISTORY, MENTION_EVERYONE, USE_EXTERNAL_EMOJIS, CONNECT, SPEAK, USE_VAD, CHANGE_NICKNAME, USE_APPLICATION_COMMANDS, REQUEST_TO_SPEAK, CREATE_PUBLIC_THREADS, CREATE_PRIVATE_THREADS, USE_EXTERNAL_STICKERS, SEND_MESSAGES_IN_THREADS, USE_EMBEDDED_ACTIVITIES, USE_SOUNDBOARD, SEND_VOICE_MESSAGES, CREATE_GUILD_EXPRESSIONS, CREATE_EVENTS, USE_EXTERNAL_SOUNDS, SEND_POLLS, USE_EXTERNAL_APPS
```

### Checking a Role
Here, the channel has an overwrite that allows the Helpers role to manage messages.
```
$nomention
$if[$checkContains[$channelPerms[$mentionedChannels[1];$mentionedRoles[1]];MANAGE_MESSAGES]==true]
Members with <@&$mentionedRoles[1]> can delete messages in <#$mentionedChannels[1]>.
$else
Members with <@&$mentionedRoles[1]> can't delete messages in <#$mentionedChannels[1]>.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#announcements> <@&Helpers>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Members with <@&Helpers> can delete messages in <#announcements>.
```

```admonish tip
Some names contain others: `SEND_MESSAGES_IN_THREADS` contains `SEND_MESSAGES`, so [`$checkContains[]`](./checkContains.md) can't tell them apart. To check a member, use [`$checkUserChannelPerms[]`](./checkUserChannelPerms.md) instead.
```

```admonish question title="What is this?"
- How [`$mentionedChannels[]`](./mentionedChannels.md) works?
- How [`$mentionedRoles[]`](./mentionedRoles.md) works?
- How [`$checkContains[]`](./checkContains.md) works?
```

## Related Functions
- [`$checkUserChannelPerms[]`](./checkUserChannelPerms.md)
- [`$checkChannelPerms[]`](./checkChannelPerms.md)
- [`$userPerms[]`](./userPerms.md)
- [`$rolePerms[]`](./rolePerms.md)
