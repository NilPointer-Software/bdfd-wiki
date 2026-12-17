# $auditLog[]
Returns data from the latest entries of the current server's [audit log](https://support.discord.com/hc/en-us/articles/360032800211-Audit-Logs-Overview), newest first. You can keep only the entries of one action, or only the ones made by one user.

## Syntax
```
$auditLog[(Action;User ID;Limit;Property;Separator)]
```

### Parameters
- `Action` `(Type: String || Flag: Vacantable)`: Only entries of this action. See [Actions](#actions). Leave empty for any action.
- `User ID` `(Type: Snowflake || Flag: Vacantable)`: Only entries made by this user, for example the moderator who banned someone. Leave empty for any user.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many entries to return, from `1` to `100`. Defaults to `1`. A negative number or one above `100` returns an error.
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return for each entry. Defaults to `id`.
  - `id`: the entry's ID.
  - `userID`: the ID of the user who did the action.
  - `targetID`: the ID of what the action was done to: the user, role, channel, message author, etc.
  - `reason`: the reason given for the action. Empty if none was given.
  - `action`: the action's name, such as `memberBanAdd`. See [Actions](#actions).
  - `actionType`: the action's number, such as `22`.
  - `timestamp`: when the action happened, as a Unix timestamp in seconds.
  - `channelID`: the channel the action happened in. Only set for some actions, such as `messageDelete`, `messagePin` and `memberMove`.
  - `count`: how many things the entry covers. Only set for `messageDelete`, `messageBulkDelete`, `memberMove` and `memberDisconnect`.
  - `changedKeys`: the names of the settings the action changed, separated by `/`, such as `name/color`.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the entries when `Limit` is more than `1`. Defaults to `, `.

```admonish info
Returns nothing when no entry matches. Discord keeps audit log entries for 45 days.
```

## Example
Right after a moderator created and then deleted a role:

```
$nomention
Latest action: $auditLog[;;;action] by <@$auditLog[;;;userID]>
Last 3 actions: $auditLog[;;3;action; then ]
Your last action: $auditLog[;$authorID;;action]
Deleted role ID: $auditLog[roleDelete;;;targetID]
Role created <t:$auditLog[roleCreate;;;timestamp]:R>, changes: $auditLog[roleCreate;;;changedKeys]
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
    Latest action: roleDelete by <@Kuba>
    Last 3 actions: roleDelete then roleCreate then channelDelete
    Your last action: roleDelete
    Deleted role ID: 1582879999352905838
    Role created 2 minutes ago, changes: name/permissions/color/hoist/mentionable/colors
```

```admonish question title="What is this?"
How [`$authorID`](./authorID.md) works?
```

## Actions
The `Action` argument takes the action's name or its number. Names don't care about upper or lower case or underscores, so `memberBanAdd`, `memberbanadd`, `MEMBER_BAN_ADD` and `22` all mean the same action. An unknown name returns an error.

| Action | Number | Action | Number |
| --- | --- | --- | --- |
| `guildUpdate` | 1 | `integrationDelete` | 82 |
| `channelCreate` | 10 | `stageInstanceCreate` | 83 |
| `channelUpdate` | 11 | `stageInstanceUpdate` | 84 |
| `channelDelete` | 12 | `stageInstanceDelete` | 85 |
| `channelOverwriteCreate` | 13 | `stickerCreate` | 90 |
| `channelOverwriteUpdate` | 14 | `stickerUpdate` | 91 |
| `channelOverwriteDelete` | 15 | `stickerDelete` | 92 |
| `memberKick` | 20 | `guildScheduledEventCreate` | 100 |
| `memberPrune` | 21 | `guildScheduledEventUpdate` | 101 |
| `memberBanAdd` | 22 | `guildScheduledEventDelete` | 102 |
| `memberBanRemove` | 23 | `threadCreate` | 110 |
| `memberUpdate` | 24 | `threadUpdate` | 111 |
| `memberRoleUpdate` | 25 | `threadDelete` | 112 |
| `memberMove` | 26 | `applicationCommandPermissionUpdate` | 121 |
| `memberDisconnect` | 27 | `soundboardSoundCreate` | 130 |
| `botAdd` | 28 | `soundboardSoundUpdate` | 131 |
| `roleCreate` | 30 | `soundboardSoundDelete` | 132 |
| `roleUpdate` | 31 | `autoModerationRuleCreate` | 140 |
| `roleDelete` | 32 | `autoModerationRuleUpdate` | 141 |
| `inviteCreate` | 40 | `autoModerationRuleDelete` | 142 |
| `inviteUpdate` | 41 | `autoModerationBlockMessage` | 143 |
| `inviteDelete` | 42 | `autoModerationFlagToChannel` | 144 |
| `webhookCreate` | 50 | `autoModerationUserCommunicationDisabled` | 145 |
| `webhookUpdate` | 51 | `autoModerationQuarantineUser` | 146 |
| `webhookDelete` | 52 | `creatorMonetizationRequestCreated` | 150 |
| `emojiCreate` | 60 | `creatorMonetizationTermsAccepted` | 151 |
| `emojiUpdate` | 61 | `onboardingPromptCreate` | 163 |
| `emojiDelete` | 62 | `onboardingPromptUpdate` | 164 |
| `messageDelete` | 72 | `onboardingPromptDelete` | 165 |
| `messageBulkDelete` | 73 | `onboardingCreate` | 166 |
| `messagePin` | 74 | `onboardingUpdate` | 167 |
| `messageUnpin` | 75 | `homeSettingsCreate` | 190 |
| `integrationCreate` | 80 | `homeSettingsUpdate` | 191 |
| `integrationUpdate` | 81 |  |  |

Discord adds new actions from time to time. A newer action that isn't in this list can still be passed by its number, as long as Discord knows it; a number Discord doesn't know returns an error. The `action` property returns the number for actions that have no name in this list.

```admonish warning
- `memberUpdate` covers nickname changes and timeouts, `memberRoleUpdate` covers roles given or taken.
- Discord only logs `messageDelete` when someone deletes another member's message, not their own, and groups several deletes of the same author's messages into one entry (see the `count` property).
- Members leaving on their own aren't in the audit log, only kicks (`memberKick`) and bans (`memberBanAdd`).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `viewauditlog`

## Related Functions
- [`$auditLog`](./auditLog.md)
- [`$getBanReason[]`](./getBanReason.md)
