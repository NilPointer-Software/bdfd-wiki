# $endStage[]
Ends the stage running in the given stage channel.

## Syntax
```
$endStage[Channel ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The stage channel to end the stage in. If left empty, the current channel is used, which must be a stage channel.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`
- `voicemute`
- `movemembers`

```admonish warning title="Community Servers Only"
Discord only allows stage channels in Community servers.
```

## Example
```
$nomention
$endStage[$mentionedChannels[1]]
Ended the stage in <#$mentionedChannels[1]>.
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
    Ended the stage in <#Town Hall>.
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
    ❌ Function <code>$endStage</code> at <code>2:31</code> returned an error: This is not a stage channel
```
~~~

```admonish warning
If no stage is running in the channel, the function returns an error: `No stage is running in this channel`.
```

```admonish tip
To start a stage, use [`$startStage[]`](./startStage.md).
```
