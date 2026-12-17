# $addStringSelect
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds a string select menu, a drop-down list with options you choose yourself. Add the options with [`$addStringSelectOption[]`](./addStringSelectOption.md). The menu can go in a Components V2 message, inside an [action row](./addActionRow.md), or in a [modal](./newModal.md), inside a [label](./addLabel.md).

## Syntax
```
$addStringSelect[Select Menu ID;Placeholder;Min Values;Max Values;Disabled;Action Row ID / Label ID]
```

```admonish warning title="Limit"
An action row holds one select menu and nothing else, so it can't also have buttons. A select menu can have at most 25 options, and a message can have at most 40 components.
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: The ID of the menu, up to 100 characters. In a message, picking options runs the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command with this ID. In a modal, it's the field ID you read with [`$input[]`](./input.md) or [`$inputValues[]`](./inputValues.md). [`$addStringSelectOption[]`](./addStringSelectOption.md) uses it to find the menu.
- `Placeholder` `(Type: String || Flag: Emptiable)`: The text shown while nothing is picked, up to 150 characters.
- `Min Values` `(Type: Integer || Flag: Emptiable)`: The fewest options the user must pick, from `0` to `25`. Empty means `0`.
- `Max Values` `(Type: Integer || Flag: Emptiable)`: The most options the user can pick, from `1` to `25`. Empty or `0` means `1`. `Min Values` can't be greater than `Max Values`.
- `Disabled` `(Type: Bool || Flag: Emptiable)`: If set to `yes`, the menu is shown but can't be used. Defaults to `no`.
- `Action Row ID / Label ID` `(Type: String || Flag: Required)`: In a message, the ID of the [action row](./addActionRow.md) to put the menu in. In a modal, the ID of the [label](./addLabel.md) to put it in.

```admonish fail title="It's important!"
The menu needs at least one option, and every option needs a different value. Otherwise the bot replies with an error instead of the message, for example:
`⚠️ String Select Menu needs at least 1 option`
```

## Messages and Modals
- **In a message:** add an action row with [`$addActionRow[]`](./addActionRow.md) first (it can be inside a [container](./addContainer.md)) and pass its ID. Read the picked values with [`$getStringSelectValues[]`](./getStringSelectValues.md), [`$getStringSelectValue[]`](./getStringSelectValue.md) or [`$getStringSelectCount`](./getStringSelectCount.md) in the `$onInteraction[]` command.
- **In a modal:** add a label with [`$addLabel[]`](./addLabel.md) first and pass its ID. `Min Values` set to `0` makes the field optional. `Disabled` can't be `yes` in a modal. Read the picked values with [`$input[]`](./input.md) (the first one) or [`$inputValues[]`](./inputValues.md) (all of them).

## Example
```
$nomention
$addTextDisplay[Pick your favorite fruit:]
$addActionRow[fruitRow]
$addStringSelect[fruit;Choose a fruit;1;1;no;fruitRow]
$addStringSelectOption[Apple;apple;Crunchy and sweet;🍎;no;fruit]
$addStringSelectOption[Banana;banana;Soft and yellow;🍌;no;fruit]
$addStringSelectOption[Cherry;cherry;Small and red;🍒;no;fruit]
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
  content: |
    Pick your favorite fruit:
```

Under the text, the message has a menu with the placeholder "Choose a fruit" and the three options.

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md) and [`$addStringSelectOption[]`](./addStringSelectOption.md) work?
```

### Reading the Pick
1. Create two commands.

    - Code with trigger `!example`: the code from the example above.
    - Code with trigger `$onInteraction[fruit]`:
      ```
      $nomention
      $ephemeral
      You picked: $getStringSelectValues[]
      ```
2. Run `!example` and pick **Cherry** in the menu.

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
    Pick your favorite fruit:
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked: cherry
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

### In a Modal
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!example`:
      ```
      $nomention
      Ready to sign up?
      $addButton[no;signup;Sign up;primary]
      ```
    - Code with trigger `$onInteraction[signup]`:
      ```
      $newModal[signupForm;Sign Up]
      $addLabel[fruitLabel;Favorite fruit;Pick one]
      $addStringSelect[fruitField;Choose a fruit;1;1;no;fruitLabel]
      $addStringSelectOption[Apple;apple;;🍎;no;fruitField]
      $addStringSelectOption[Banana;banana;;🍌;no;fruitField]
      $addStringSelectOption[Cherry;cherry;;🍒;no;fruitField]
      ```
    - Code with trigger `$onInteraction[signupForm]`:
      ```
      $nomention
      $ephemeral
      You picked: $input[fruitField]
      ```
2. Run `!example`, click **Sign up**, pick **Banana** and submit the modal.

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
    Ready to sign up?
  components:
    -
      - type: primary
        label: Sign up
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked: banana
```

```admonish question title="What is this?"
How [`$addButton[]`](./addButton.md), [`$newModal[]`](./newModal.md), [`$addLabel[]`](./addLabel.md) and [`$input[]`](./input.md) work?
```

## Related Functions
- [`$addUserSelect[]`](./addUserSelect.md)
- [`$addRoleSelect[]`](./addRoleSelect.md)
- [`$addMentionableSelect[]`](./addMentionableSelect.md)
- [`$newSelectMenu[]`](./newSelectMenu.md): the older select menu for messages without Components V2.
