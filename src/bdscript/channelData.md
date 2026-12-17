# $channelData
Returns one property of a channel, thread, forum or forum post, such as its name, slowmode, bitrate or applied tags.

## Syntax
```
$channelData[Channel ID;Property;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel or thread to read. Leave it empty to use the current channel.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. See the tables below.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the items of properties that return a list. Defaults to `, ` (a comma and a space).

> [How do I find channel IDs? (click-me)](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID-)

### Properties
Property names aren't case-sensitive. Timestamps are Unix timestamps in seconds, which you can show with `<t:timestamp:R>`.

**Any channel**

| Property | Returns |
| --- | --- |
| `name` | The channel's name. |
| `type` | `text`, `voice`, `category`, `announcement`, `stage`, `forum`, `media`, `directory`, `publicThread`, `privateThread` or `announcementThread`. |
| `topic` | The channel's topic. For a forum, its post guidelines. |
| `position` | The channel's position in the channel list. |
| `parentID` | The ID of the category the channel is in. For a thread or forum post, the ID of its channel. |
| `guildID` | The ID of the server the channel is in. |
| `nsfw` | `true` if the channel is age-restricted, otherwise `false`. |
| `slowmode` | The slowmode in seconds. `0` means no slowmode. |
| `flags` | The channel's flags as a number. |
| `lastMessageID` | The ID of the last message sent in the channel. |
| `lastPinTimestamp` | When a message was last pinned in the channel. Empty if nothing was pinned. |
| `permissionOverwrites` | The IDs of the roles and users that have a permission overwrite in the channel, joined with the separator. |
| `spoiler` | `true` if the channel is a spoiler channel, where members confirm before they see its content, otherwise `false`. |

**Voice and stage channels** (empty for other channels)

| Property | Returns |
| --- | --- |
| `bitrate` | The bitrate in kbps. |
| `userLimit` | The user limit. `0` means no limit. |
| `rtcRegion` | The voice region, or `auto` when Discord picks it. |
| `videoQuality` | `auto` or `full`. |

**Channels that hold threads** (empty when not set)

| Property | Returns |
| --- | --- |
| `defaultAutoArchive` | After how many minutes of inactivity new threads are archived. |
| `defaultThreadSlowmode` | The slowmode in seconds that new threads start with. |
| `defaultReaction` | The emoji shown on new forum posts. |
| `defaultSortOrder` | How a forum sorts its posts: `latestActivity` or `creationDate`. |

**Forum and media channels** (`requireTag` returns `false` for other channels, the rest return an error)

| Property | Returns |
| --- | --- |
| `defaultLayout` | `list`, `gallery` or `notSet`. |
| `availableTags` | The names of the tags that posts can use, joined with the separator. |
| `availableTagIDs` | The IDs of those tags, joined with the separator. |
| `requireTag` | `true` if every post needs a tag, otherwise `false`. |

**Threads and forum posts** (`ownerID` returns nothing and `pinned` returns `false` for other channels, the rest return an error)

| Property | Returns |
| --- | --- |
| `ownerID` | The ID of the user who started the thread. |
| `appliedTags` | The names of the tags on the forum post, joined with the separator. |
| `appliedTagIDs` | The IDs of those tags, joined with the separator. |
| `messageCount` | The number of messages in the thread, without the starter message and deleted messages. |
| `totalMessagesSent` | The number of messages ever sent in the thread, including deleted ones. |
| `memberCount` | The number of members in the thread. Discord stops counting at 50. |
| `archived` | `true` if the thread is archived, otherwise `false`. |
| `locked` | `true` if the thread is locked, otherwise `false`. |
| `invitable` | For private threads, `true` if members who aren't moderators can add others. Always `true` for public threads. |
| `autoArchiveDuration` | After how many minutes of inactivity the thread is archived. |
| `archiveTimestamp` | When the thread was last archived or unarchived. |
| `createdTimestamp` | When the thread was created. Empty for threads created before 2022. |
| `pinned` | `true` if the forum post is pinned, otherwise `false`. |

```admonish fail title="It's important!"
- An ID that isn't a channel returns an error:
  `Could not find the channel!`
- The bot must be able to view the channel. Otherwise it returns an error:
  `Could not fetch the channel! Make sure the bot can view it`
- A thread-only or forum-only property used on another channel returns an error, for example:
  `messageCount is only available for threads and forum posts`
```

## Example
```
$nomention
Name: $channelData[$mentionedChannels[1];name]
Type: $channelData[$mentionedChannels[1];type]
Topic: $channelData[$mentionedChannels[1];topic]
Slowmode: $channelData[$mentionedChannels[1];slowmode] seconds
NSFW: $channelData[$mentionedChannels[1];nsfw]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#general>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Name: general
    Type: text
    Topic: Talk about anything here
    Slowmode: 5 seconds
    NSFW: false
```

### Threads
```
$nomention
Started by: <@$channelData[$mentionedChannels[1];ownerID]>
Parent channel: <#$channelData[$mentionedChannels[1];parentID]>
Archived: $channelData[$mentionedChannels[1];archived]
Archives after: $channelData[$mentionedChannels[1];autoArchiveDuration] minutes of inactivity
Created: <t:$channelData[$mentionedChannels[1];createdTimestamp]:R>
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#help-thread>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Started by: <@Kuba>
    Parent channel: <#general>
    Archived: false
    Archives after: 1440 minutes of inactivity
    Created: <div class="discord-time-mark">a few seconds ago</div>
```

### Voice Channels
```
$nomention
Bitrate: $channelData[$mentionedChannels[1];bitrate] kbps
User limit: $channelData[$mentionedChannels[1];userLimit]
Region: $channelData[$mentionedChannels[1];rtcRegion]
Video quality: $channelData[$mentionedChannels[1];videoQuality]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Lounge>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Bitrate: 64 kbps
    User limit: 5
    Region: auto
    Video quality: auto
```

### Forums
```
$nomention
Tags: $channelData[$mentionedChannels[1];availableTags]
Tag required: $channelData[$mentionedChannels[1];requireTag]
Layout: $channelData[$mentionedChannels[1];defaultLayout]
Sort order: $channelData[$mentionedChannels[1];defaultSortOrder]
Reaction: $channelData[$mentionedChannels[1];defaultReaction]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#feedback>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Tags: Bug, Suggestion, Question
    Tag required: false
    Layout: gallery
    Sort order: creationDate
    Reaction: 👍
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

## Related Functions
- [`$channelName[]`](./channelName.md)
- [`$channelTopic[]`](./channelTopicComplex.md)
- [`$channelType[]`](./channelType.md)
- [`$channelPerms[]`](./channelPerms.md)
