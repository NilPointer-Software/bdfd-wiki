# $editComponents
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Replaces all components of a Components V2 message the bot sent with the Components V2 components built so far. After editing, the components are cleared, so the rest of the code builds the command's own response from scratch.

## Syntax
```
$editComponents[Channel ID;Message ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Required)`: The channel the message is in.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The message to edit. It has to be a Components V2 message sent by the bot, for example with [`$sendComponents[]`](./sendComponents.md).

```admonish fail title="It's important!"
Discord doesn't let a plain text or embed message become a Components V2 message. Editing one returns an error like this:
`Could not edit the message! Only Components V2 messages sent by the bot can be edited.`
```

## Example
```
$nomention
$addTextDisplay[Loading the leaderboard...]
$var[messageID;$sendComponents[$channelID;yes]]
$addContainer[board;#FEE75C]
$addTextDisplay[## Leaderboard;board]
$addTextDisplay[1. Kuba - 120 points
2. BDFD Support - 95 points;board]
$editComponents[$channelID;$var[messageID]]
```

The bot first sends `Loading the leaderboard...`, then edits the same message into:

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
  edited: true
  content: <none>
  embed:
    description: |
      <b>Leaderboard</b>
      1. Kuba - 120 points
      2. BDFD Support - 95 points
    color: "#FEE75C"
```

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md), [`$sendComponents[]`](./sendComponents.md), [`$addContainer[]`](./addContainer.md), [`$var[]`](./var.md) and [`$channelID`](./channelID.md) work?
```

```admonish info
- The new components replace the old ones completely, so build the whole message again, not only the parts that change.
- Files can't be added when editing. If the components use a file from [`$addFile[]`](./addFile.md), send a new message with [`$sendComponents[]`](./sendComponents.md) instead.
- The function can't be used inside `$async[]`, or while building a [modal](./newModal.md).
```
