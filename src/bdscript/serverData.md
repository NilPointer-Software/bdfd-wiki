# $serverData
Returns one property of a server, such as its name, verification level, boost tier, features or member count.

## Syntax
```
$serverData[Guild ID;Property;(Separator)]
```

### Parameters
- `Guild ID` `(Type: Snowflake || Flag: Emptiable)`: The server to read. Leave it empty to use the current server. The bot must be in that server.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. See the tables below.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the server's features when `Property` is `features`. Defaults to `, ` (a comma and a space).

> [How do I find server IDs? (click-me)](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID-)

### Properties
Property names aren't case-sensitive. Properties that aren't set (an empty description, no AFK channel, no banner) return nothing. Timestamps are Unix timestamps in seconds, which you can show with `<t:timestamp:R>`.

**General**

| Property | Returns |
| --- | --- |
| `name` | The server's name. |
| `id` | The server's ID. |
| `description` | The server's description. |
| `ownerID` | The ID of the server's owner. |
| `preferredLocale` | The server's language, e.g. `en-US`. |
| `vanityURL` | The code of the server's vanity invite (e.g. `bdfd` for `discord.gg/bdfd`). |
| `features` | The server's [features](https://discord.com/developers/docs/resources/guild#guild-object-guild-features) (e.g. `COMMUNITY`, `ANIMATED_ICON`), joined with the separator. |

**Images** (links to the image, `.gif` when it is animated)

| Property | Returns |
| --- | --- |
| `icon` | The server's icon. |
| `banner` | The server's banner. |
| `splash` | The server's invite background. |
| `discoverySplash` | The server's background in Server Discovery. |

**Safety and moderation**

| Property | Returns |
| --- | --- |
| `verificationLevel` | `none`, `low`, `medium`, `high` or `veryHigh`. |
| `explicitContentFilter` | `disabled`, `membersWithoutRoles` or `allMembers`. |
| `mfaLevel` | `elevated` if moderators need two-factor authentication, otherwise `none`. |
| `nsfwLevel` | `default`, `explicit`, `safe` or `ageRestricted`. |
| `defaultNotifications` | `allMessages` or `onlyMentions`. |
| `invitesPausedUntil` | When paused invites resume. Empty when invites aren't paused. |
| `dmsPausedUntil` | When paused direct messages between members resume. Empty when they aren't paused. |
| `raidDetectedAt` | When Discord last detected a raid. |
| `dmSpamDetectedAt` | When Discord last detected DM spam. |

**Channels** (channel IDs)

| Property | Returns |
| --- | --- |
| `systemChannelID` | The channel where join and boost messages are sent. |
| `rulesChannelID` | The rules channel of a Community server. |
| `publicUpdatesChannelID` | The channel where Discord sends Community updates. |
| `safetyAlertsChannelID` | The channel where Discord sends safety alerts. |
| `afkChannelID` | The AFK voice channel. |
| `afkTimeout` | After how many seconds of inactivity members are moved to the AFK channel. |
| `widgetEnabled` | `true` if the server widget is enabled, otherwise `false`. |
| `widgetChannelID` | The channel the server widget invites to. |

**Boosts and members**

| Property | Returns |
| --- | --- |
| `premiumTier` | The server's boost level, from `0` to `3`. |
| `boostCount` | How many boosts the server has. |
| `boosterRoleID` | The ID of the server's Booster role. Empty if the server has never been boosted. |
| `progressBar` | `true` if the boost progress bar is shown, otherwise `false`. |
| `approxMembers` | About how many members the server has. |
| `approxOnline` | About how many members are online. |
| `maxMembers` | How many members the server can have. |
| `maxVideoChannelUsers` | How many people can use video in a voice channel at once. |
| `maxStageVideoChannelUsers` | How many people can watch video in a stage at once. |

## Example
```
$nomention
Name: $serverData[;name]
Owner ID: $serverData[;ownerID]
Verification level: $serverData[;verificationLevel]
Boost tier: $serverData[;premiumTier] ($serverData[;boostCount] boosts)
Members: $serverData[;approxMembers] ($serverData[;approxOnline] online)
Features: $serverData[;features; | ]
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
    Name: BDFD Testing
    Owner ID: 390515191819010058
    Verification level: none
    Boost tier: 0 (0 boosts)
    Members: 14 (3 online)
    Features: GUILD_ONBOARDING_EVER_ENABLED | SOUNDBOARD
```

Reading a server by its ID, to check whether its invites are paused:

```
$nomention
$if[$serverData[$message;invitesPausedUntil]==]
Invites are open in $serverData[$message;name].
$else
Invites are paused until <t:$serverData[$message;invitesPausedUntil]:f>.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 527512208385638410
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Invites are open in BDFD Testing.
```

```admonish note
Member counts are approximate and come from Discord, so they can be slightly behind. Use [`$membersCount`](./membersCount.md) for the exact number of members in the current server.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$if`](./if.md) work?
```
