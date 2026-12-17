# $endStage
Ends the stage running in the current stage channel. Use it in the text chat of a stage channel.

## Syntax
```
$endStage
```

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
$endStage
The stage has ended.
```

Used in the text chat of a stage channel with a running stage:

``` discord yaml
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
    The stage has ended.
```

~~~admonish note
Used in a channel that isn't a stage channel, it returns an error:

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
    ❌ Function <code>$endStage</code> at <code>2:10</code> returned an error: This is not a stage channel
```
~~~

```admonish warning
If no stage is running in the channel, the function returns an error: `No stage is running in this channel`.
```

```admonish tip
- To end the stage of another stage channel, use [`$endStage[]`](./endStageComplex.md).
- To start a stage, use [`$startStage[]`](./startStage.md).
```
