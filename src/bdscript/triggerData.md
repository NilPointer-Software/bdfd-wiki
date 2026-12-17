# $triggerData
Returns a detail of the event that triggered a [callback](../callbacks/introduction.md), such as the channel, the message, the emoji or the old channel. Returns nothing if the event doesn't have that detail, or if the command wasn't triggered by a callback.

## Syntax
```
$triggerData[Property]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: The detail to get. Every callback fills `event` (the callback's name without `$`, for example `onMessageUpdate`) and `serverID`. The other properties depend on the callback, see [Properties](#properties) below.

## Example
A command with the `$onMessageUpdate` trigger, which runs when someone edits a message:
```
$nomention
$username[$triggerData[userID]] edited a message in <#$triggerData[channelID]>.
New text: $triggerData[content]
Edited: <t:$triggerData[timestamp]:R>
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    Hello everyone! <i>(edited)</i>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Kuba edited a message in <#general>.
    New text: Hello everyone!
    Edited: <div class="discord-time-mark">a few seconds ago</div>
```

## Properties
| Callback | Properties |
|---|---|
| `$onMessageUpdate` | `channelID`, `messageID`, `userID`, `content` (the new text), `timestamp` (when it was edited) |
| `$onBulkDelete` | `channelID`, `messageIDs`, `count` |
| `$onPinsUpdate` | `channelID`, `timestamp` (when the latest pinned message was pinned) |
| `$onPollVote`, `$onPollVoteRemove` | `channelID`, `messageID`, `userID`, `answerID` |
| `$onReactionAdd`, `$onReactionRemove` | `channelID`, `messageID`, `userID`, `emoji`, `emojiID` (empty for default emojis), `emojiName`, `isSuperReaction`, `messageAuthorID` |
| `$onMemberUpdate` | `userID`, `nickname`, `roles`, `timeoutUntil`, `boostingSince`, `pending`, `rolesKnown`. When `rolesKnown` is `true`, also `addedRoles`, `removedRoles`, `oldNickname` and `changed` (`roles`, `nickname`, `timeout`) |
| `$onBoost` | `userID`, `nickname`, `roles`, `timeoutUntil`, `boostingSince`, `pending` |
| `$onVoiceJoin`, `$onVoiceLeave`, `$onVoiceMove`, `$onVoiceUpdate` | `channelID` (the channel left, for `$onVoiceLeave`), `oldChannelID`, `userID`, `muted`, `deafened`, `selfMuted`, `selfDeafened`, `streaming`, `camera`, `suppressed`. `$onVoiceUpdate` also fills `changed` with the names of the ones that changed |
| `$onChannelCreate`, `$onChannelUpdate`, `$onChannelDelete` | `channelID`, `name`, `topic`, `channelType`, `parentID`, `position`, `nsfw`, `slowmode` |
| `$onThreadCreate`, `$onThreadUpdate` | `channelID`, `name`, `channelType`, `parentID`, `ownerID`, `appliedTags`, `isForumPost`, `archived`, `locked`. A new forum post also fills `messageID` |
| `$onThreadDelete` | `channelID`, `parentID`, `channelType` |
| `$onRoleCreate`, `$onRoleUpdate`, `$onRoleDelete` | `roleID`, `name`, `color`, `hoisted`, `mentionable`, `permissions`, `position`. `$onRoleUpdate` also fills `oldName` and `changed` (`name`, `color`, `hoisted`, `mentionable`, `permissions`, `position`) |
| `$onServerUpdate` | `name`, `description`, `ownerID`, `systemChannelID`, `boostCount`, `boostLevel`, `oldName`, `oldDescription`, `changed` (`name`, `description`, `boostCount`) |
| `$onBotJoin` | `name`, `description`, `ownerID`, `systemChannelID`, `boostCount`, `boostLevel`, `memberCount` |
| `$onBotLeave` | `name` |
| `$onInviteCreate` | `channelID`, `code`, `maxUses`, `maxAge`, `temporary`, `expiresAt`, `userID` |
| `$onInviteDelete` | `channelID`, `code` |
| `$onAuditLog` | `entryID`, `userID` (who did it), `targetID`, `action`, `actionType`, `reason`, `channelID`, `messageID`, `count`, `changedKeys`, `oldValue` and `newValue` (of the first changed key), `addedRoles`, `removedRoles` |
| `$onAutoModAction` | `channelID`, `messageID`, `userID`, `ruleID`, `action`, `content`, `keyword`, `matchedContent` |
| `$onEventCreate`, `$onEventUpdate`, `$onEventDelete` | `eventID`, `channelID`, `userID` (the creator), `name`, `description`, `status`, `startTime`, `endTime`, `location` |
| [`$onJoined`](../callbacks/onJoined.md), [`$onLeave`](../callbacks/onLeave.md), [`$onBanAdd`](../callbacks/onBanAdd.md), [`$onBanRemove`](../callbacks/onBanRemove.md) | `userID` |
| [`$onMessageDelete`](../callbacks/onMessageDelete.md) | `userID`, `channelID`, `messageID` |
| [`$onInteraction`](../callbacks/onInteraction.md), [`$onInteraction[]`](../callbacks/onInteractionComplex.md), `$onInteractionPrefix[]`, `$onAutoComplete[]` | `channelID`, `messageID` (the message with the component; empty for `$onAutoComplete[]` and for modals opened from slash commands), `userID` (who used it) |
| [Awaited reactions](../premium/awaitedReactions.md) | Same as `$onReactionAdd`. `event` is `reaction` |

```admonish info title="Values"
- Times (`timestamp`, `timeoutUntil`, `boostingSince`, `expiresAt`, `startTime`, `endTime`) are [unix timestamps](https://www.unixtimestamp.com/) in seconds.
- Yes/no details return `true` or `false`.
- Lists (`roles`, `addedRoles`, `removedRoles`, `messageIDs`, `appliedTags`, `changed`, `changedKeys`) are separated by `, `.
- `color` is a hex color without `#`, for example `E67E22`.
```

```admonish note
Text written by other people, such as `content` or `name`, is returned as plain text: functions written in it don't run, and mentions in it don't ping or show as mentions.
```

```admonish question title="What is this?"
How [`$username[]`](./username.md) works?
```
