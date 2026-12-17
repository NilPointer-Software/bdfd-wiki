# $responseMode
Decides whether the response to a button, select menu or modal replaces the message it was used on, or is sent as a new message.

## Syntax
```
$responseMode[Mode]
```

### Parameters
- `Mode` `(Type: Enum || Flag: Required)`: `edit` or `reply`. Check [this section](#modes) for more details.

## Modes
| Mode | What it does |
|------|--------------|
| `edit` | The response replaces the message the button, select menu or modal was used on. |
| `reply` | The response is sent as a new message, and the message stays as it was. |

Without `$responseMode[]`:
- buttons and select menus edit their message;
- modals send a new message.

```admonish info
- It only works in [`$onInteraction`](../callbacks/onInteraction.md) and [`$onInteraction[]`](../callbacks/onInteractionComplex.md) commands. In other commands, slash commands included, it does nothing.
- `edit` does nothing for modals opened from a slash command, because there is no message to edit.
- With [`$ephemeral`](./ephemeral.md), the response is always a new hidden message.
```

```admonish warning title="Components V2 messages"
Only a Components V2 response can edit a Components V2 message. If a button or select menu on such a message answers with plain text or embeds, the bot sends this error as a hidden message instead:

`` ❌ The clicked message uses Components V2, so only a Components V2 response can edit it. Add `$responseMode[reply]` to send this response as a new message, or build it with Components V2 functions such as `$addTextDisplay` ``

Add `$responseMode[reply]` to send the text as a new message, or build the response with functions like [`$addTextDisplay[]`](./addTextDisplay.md).
```

## Examples
### Replying to a Components V2 Message
1. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addTextDisplay[Press the button to roll a die.]
      $addActionRow[row]
      $addButtonCV2[roll;Roll;primary;no;;row]
      ```
    - Code with trigger `$onInteraction[roll]`:
      ```
      $nomention
      $responseMode[reply]
      You rolled a **$randomText[1;2;3;4;5;6]**!
      ```
2. Run `!example`, then press **Roll**.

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
    Press the button to roll a die.
  components:
  -
     - type: primary
       label: Roll
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You rolled a <b>1</b>!
```

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md), [`$addButtonCV2[]`](../guides/general/interactions/buttons/aboutButtons.md) and [`$randomText[]`](./randomText.md) work?
```

### Editing the Message From a Modal
1. Create three commands.

    - Code with trigger `!example`:
      ```
      $nomention
      What should we call the new channel?
      $addButton[no;suggest;Suggest a name;primary]
      ```
    - Code with trigger `$onInteraction[suggest]`:
      ```
      $newModal[suggestForm;Channel name]
      $addTextInput[name;short;Name;1;50]
      ```
    - Code with trigger `$onInteraction[suggestForm]`:
      ```
      $nomention
      $responseMode[edit]
      Thanks! You suggested **$input[name]**.
      ```
2. Run `!example`, press **Suggest a name**, type a name and submit the form.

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
    What should we call the new channel?
  components:
  -
     - type: primary
       label: Suggest a name
```

After submitting `memes`, the message becomes:

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  edited: true
  content: |
    Thanks! You suggested <b>memes</b>.
```

```admonish note
When a modal edits the message, the message keeps only what the response adds, so the button is removed. Add it again in the response if you need it.
```

```admonish question title="What is this?"
How [`$addButton[]`](./addButton.md), [`$newModal[]`](./newModal.md), [`$addTextInput[]`](./addTextInput.md) and [`$input[]`](./input.md) work?
```

## Related Functions
- [`$ephemeral`](./ephemeral.md)
- [`$defer`](./defer.md)
- [`$containerSuppressErrors[]`](./containerSuppressErrors.md)
