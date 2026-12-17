# $stageTopic[]
Returns the topic of the stage running in the given stage channel, or changes it when you give a new topic.

## Syntax
```
$stageTopic[Channel ID;(Topic)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The stage channel. If left empty, the current channel is used, which must be a stage channel.
- `Topic` `(Type: String || Flag: Vacantable)`: The new topic, up to 120 characters. Leave it out to get the current topic instead. When given, the function returns nothing.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`
- `voicemute`
- `movemembers`

These are only needed to change the topic. Reading it works without them.

```admonish warning title="Community Servers Only"
Discord only allows stage channels in Community servers.
```

## Example
```
$nomention
The stage in <#$mentionedChannels[1]> is about: $stageTopic[$mentionedChannels[1]]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Town Hall>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The stage in <#Town Hall> is about: Weekly Q&A
```

### Changing the Topic
```
$nomention
$stageTopic[$mentionedChannels[1];Q&A, part 2]
Changed the topic of <#$mentionedChannels[1]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Town Hall>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Changed the topic of <#Town Hall>.
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

~~~admonish note
If the channel isn't a stage channel, for example a normal voice channel, the function returns an error:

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
    ❌ Function <code>$stageTopic</code> at <code>2:80</code> returned an error: This is not a stage channel
```
~~~

```admonish warning
- If no stage is running in the channel, the function returns an error: `No stage is running in this channel`. Start one with [`$startStage[]`](./startStage.md) first.
- A topic longer than 120 characters returns an error: `The topic can be at most 120 characters long`.
```
