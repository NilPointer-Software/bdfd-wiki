# $addActionRow
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds an action row to the message. An action row is a line that holds buttons, added with `$addButtonCV2[]`, or a select menu, such as [`$addStringSelect[]`](./addStringSelect.md). The row can be placed in the message itself or inside a [container body](./addContainer.md).

## Syntax
```
$addActionRow[ID;(Container ID)]
```

```admonish warning title="Limit"
An action row can hold up to 5 buttons or 1 select menu, never both. It counts as a component, and a message can have a maximum of 40 components.
```

```admonish fail title="It's important!"
The action row must contain at least one button or select menu, otherwise Discord rejects the message.
```

### Parameters
- `ID` `(Type: String || Flag: Required)`: Name of the action row. Pass it to `$addButtonCV2[]` or to a select menu function to put the button or menu in this row. It's only used while building the message: clicks run the command of the button's or menu's own ID. Use a name that no container or section in the same message has.
- `Container ID` `(Type: String || Flag: Optional)`: The name of the [container body](./addContainer.md) to put the action row in. The container has to be added first. If nothing is specified, the row is attached to the message.

## Example
```
$nomention
$addContainer[menu;#5865F2]
$addTextDisplay[## Settings;menu]
$addActionRow[menuButtons;menu]
$addButtonCV2[save;Save;success;;;menuButtons]
$addButtonCV2[cancel;Cancel;danger;;;menuButtons]
$addActionRow[links]
$addButtonCV2[https://wiki.botdesignerdiscord.com;Wiki;link;;;links]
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
    description: <b>Settings</b>
    color: "#5865F2"
  components:
    -
      - type: success
        label: Save
      - type: destructive
        label: Cancel
    -
      - type: secondary
        label: Wiki
        url: https://wiki.botdesignerdiscord.com
```

The `Save` and `Cancel` buttons are inside the container, under the heading. The `Wiki` link button is in its own row below the container.

```admonish question title="What is this?"
How [`$addContainer[]`](./addContainer.md) and [`$addTextDisplay[]`](./addTextDisplay.md) work?
```

## Handling Clicks
A click on a button runs the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command with the button's ID. The reply replaces the message, and because the message is a Components V2 message, the reply has to be built with Components V2 functions too. To answer with plain text instead, add [`$responseMode[reply]`](./responseMode.md), which sends the reply as a new message:

```
$nomention
$addTextDisplay[Settings saved!]
```

with the trigger `$onInteraction[save]`.

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Settings saved!
```
