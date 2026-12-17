# $containerSuppressErrors
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Blocks sending any error messages and sends your error as a Components V2 message instead: a [container](./addContainer.md) with the error message, an optional thumbnail beside it and an optional image under it.

## Syntax
```
$containerSuppressErrors[Error message;(Color;Thumbnail URL;Image URL;Response)]
```

### Parameters
- `Error message` `(Type: String || Flag: Emptiable)`: The text to show in the container. Messages from limiter functions like [`$onlyIf[]`](./onlyIf.md) and [`$argsCheck[]`](./argsCheck.md) replace it.
- `Color` `(Type: Color || Flag: Vacantable)`: The container border color, as a color hex or a color integer number.
- `Thumbnail URL` `(Type: URL || Flag: Vacantable)`: An image shown small, to the right of the error message.
- `Image URL` `(Type: URL || Flag: Vacantable)`: An image shown under the error message.
- `Response` `(Type: Enum || Flag: Vacantable)`: How the error is sent when the command was started by a button, select menu or modal opened from a message. Check [this section](#response) for more details.

Leave the options you don't need empty.

```admonish warning title="Limit"
The error message can be at most 4000 characters long.
```

```admonish info
Put `$containerSuppressErrors[]` above the code that may fail. An error that happens before it is sent the usual way.
```

```admonish tip
When `Error message` is empty, errors are hidden without a message, and only limiter functions with their own message (like the one in [`$onlyIf[]`](./onlyIf.md)) send a container.
```

## Response
| Value | What it does |
|-------|--------------|
| `reply` | Sends the error as a new message. This is the default. |
| `edit` | Replaces the message whose button, select menu or modal started the command with the error container, buttons included. |

In other commands, such as slash commands or commands started by a message, the error is always sent as a new message. With [`$ephemeral`](./ephemeral.md), the error is always a new hidden message, even with `edit`.

```admonish note
This option only decides where the error goes. [`$responseMode[]`](./responseMode.md) decides where the normal response goes.
```

## Examples
### Example #1
```
$nomention
$containerSuppressErrors[Something went wrong. Check your math and try again.;#e74c3c]
Result: $calculate[$message]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 2+*
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  embed:
    description: Something went wrong. Check your math and try again.
    color: "#e74c3c"
```

```admonish question title="What is this?"
How [`$calculate[]`](./calculate.md) and [`$message`](./message.md) work?
```

### Example #2
Leave `Error message` empty to show the message of a limiter function instead.
```
$nomention
$containerSuppressErrors[;#e74c3c;$authorAvatar;https://placehold.co/600x200/png?text=Calculator]
$argsCheck[>1;Tell me what to calculate, for example `!example 2+2`.]
Result: $calculate[$message]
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
  content: <none>
  embed:
    description: Tell me what to calculate, for example <code>!example 2+2</code>.
    color: "#e74c3c"
    thumbnail: https://cdn.discordapp.com/embed/avatars/4.png
    image: https://placehold.co/600x200/png?text=Calculator
```

```admonish question title="What is this?"
How [`$argsCheck[]`](./argsCheck.md), [`$authorAvatar`](./authorAvatar.md), [`$calculate[]`](./calculate.md) and [`$message`](./message.md) work?
```

### Example #3
With `edit`, the error replaces the message whose button was pressed.

1. Create a `coins` variable with `40` as its default value.
2. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addContainer[shop;#5865f2]
      $addTextDisplay[**Sword** costs 100 coins.;shop]
      $addActionRow[row;shop]
      $addButtonCV2[buy;Buy;success;no;;row]
      ```
    - Code with trigger `$onInteraction[buy]`:
      ```
      $nomention
      $containerSuppressErrors[;#e74c3c;;;edit]
      $onlyIf[$getUserVar[coins]>=100;You need 100 coins to buy the sword. You have $getUserVar[coins].]
      $setUserVar[coins;$sub[$getUserVar[coins];100]]
      $addContainer[done;#2ecc71]
      $addTextDisplay[You bought the **Sword**!;done]
      ```
3. Run `!example`, then press **Buy**.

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
  content: <none>
  embed:
    description: <b>Sword</b> costs 100 coins.
    color: "#5865f2"
  components:
  -
     - type: success
       label: Buy
```

After pressing **Buy** with 40 coins, the message becomes:

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  edited: true
  content: <none>
  embed:
    description: You need 100 coins to buy the sword. You have 40.
    color: "#e74c3c"
```

```admonish question title="What is this?"
How [`$addContainer[]`](./addContainer.md), [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md), [`$addButtonCV2[]`](../guides/general/interactions/buttons/aboutButtons.md), [`$onlyIf[]`](./onlyIf.md), [`$getUserVar[]`](./getUserVar.md), [`$setUserVar[]`](./setUserVar.md) and [`$sub[]`](./sub.md) work?
```

## Related Functions
- [`$suppressErrors[]`](./suppressErrorsComplex.md)
- [`$embedSuppressErrors[]`](./embedSuppressErrors.md)
- [`$responseMode[]`](./responseMode.md)
