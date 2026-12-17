# $startStage
Starts a stage in a stage channel with the given topic, and can notify the server's members that it started.

## Syntax
```
$startStage[Channel ID;Topic;(Notify)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The stage channel to start the stage in. Leave it empty to use the current channel, which works when the command is used in the text chat of a stage channel.
- `Topic` `(Type: String || Flag: Required)`: What the stage is about, up to 120 characters. Discord shows it at the top of the stage.
- `Notify` `(Type: Bool || Flag: Vacantable)`: `yes` to send Discord's start notification to the server's members. Defaults to `no`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`
- `voicemute`
- `movemembers`

To notify members, the bot also needs `mentioneveryone`.

```admonish warning title="Community Servers Only"
Discord only allows stage channels in Community servers. In a server that isn't a Community server, you can't create a stage channel, so there is nothing to start a stage in.
```

## Example
```
$nomention
$startStage[$mentionedChannels[1];Weekly Q&A]
Started the stage in <#$mentionedChannels[1]>.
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
    Started the stage in <#Town Hall>.
```

### Notifying Members
```
$nomention
$startStage[$mentionedChannels[1];Weekly Q&A;yes]
Started the stage in <#$mentionedChannels[1]> and notified everyone.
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
    Started the stage in <#Town Hall> and notified everyone.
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
    ❌ Function <code>$startStage</code> at <code>2:44</code> returned an error: This is not a stage channel
```
~~~

```admonish warning
- A stage channel can only run one stage at a time. Starting a stage where one is already running returns an error starting with `Could not start the stage`.
- A topic longer than 120 characters returns an error: `The topic can be at most 120 characters long`.
```

```admonish tip
- The bot doesn't need to be in the stage channel to start the stage.
- To change the topic later, use [`$stageTopic[]`](./stageTopicComplex.md).
- To end the stage, use [`$endStage`](./endStage.md) or [`$endStage[]`](./endStageComplex.md).
- To let a listener speak, use [`$inviteToSpeak[]`](./inviteToSpeak.md).
```
