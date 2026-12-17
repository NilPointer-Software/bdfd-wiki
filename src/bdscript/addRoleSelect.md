# $addRoleSelect
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds a role select menu, which lets the user pick roles of the server. Discord fills in the list, so you don't add options. The menu can go in a Components V2 message, inside an [action row](./addActionRow.md), or in a [modal](./newModal.md), inside a [label](./addLabel.md).

## Syntax
```
$addRoleSelect[Select Menu ID;Placeholder;Min Values;Max Values;Disabled;Action Row ID / Label ID]
```

```admonish warning title="Limit"
An action row holds one select menu and nothing else, so it can't also have buttons. A message can have at most 40 components.
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: The ID of the menu, up to 100 characters. In a message, picking roles runs the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command with this ID. In a modal, it's the field ID you read with [`$input[]`](./input.md) or [`$inputValues[]`](./inputValues.md).
- `Placeholder` `(Type: String || Flag: Emptiable)`: The text shown while nothing is picked, up to 150 characters.
- `Min Values` `(Type: Integer || Flag: Emptiable)`: The fewest roles the user must pick, from `0` to `25`. Empty means `0`.
- `Max Values` `(Type: Integer || Flag: Emptiable)`: The most roles the user can pick, from `1` to `25`. Empty or `0` means `1`. `Min Values` can't be greater than `Max Values`.
- `Disabled` `(Type: Bool || Flag: Emptiable)`: If set to `yes`, the menu is shown but can't be used. Defaults to `no`.
- `Action Row ID / Label ID` `(Type: String || Flag: Required)`: In a message, the ID of the [action row](./addActionRow.md) to put the menu in. In a modal, the ID of the [label](./addLabel.md) to put it in.

```admonish tip
To have roles already picked when the menu appears, use [`$addSelectDefaultValue[]`](./addSelectDefaultValue.md).
```

```admonish warning
The menu only reports which roles were picked. It doesn't give or remove them. If you use the picks to give roles, check them first: anyone who can use the menu can pick any role in the list.
```

## Messages and Modals
- **In a message:** add an action row with [`$addActionRow[]`](./addActionRow.md) first and pass its ID. Read the picked role IDs with [`$getRoleSelectRoleIDs[]`](./getRoleSelectRoleIDs.md), [`$getRoleSelectRoleID[]`](./getRoleSelectRoleID.md) or [`$getRoleSelectRoleCount`](./getRoleSelectRoleCount.md) in the `$onInteraction[]` command.
- **In a modal:** add a label with [`$addLabel[]`](./addLabel.md) first and pass its ID. `Min Values` set to `0` makes the field optional. `Disabled` can't be `yes` in a modal. Read the picked role IDs with [`$input[]`](./input.md) (the first one) or [`$inputValues[]`](./inputValues.md) (all of them).

## Example
```
$nomention
$addTextDisplay[Which roles can see the new channel?]
$addActionRow[roleRow]
$addRoleSelect[roles;Pick the roles;1;5;no;roleRow]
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
    Which roles can see the new channel?
```

Under the text, the message has a menu with the placeholder "Pick the roles".

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md) and [`$addActionRow[]`](./addActionRow.md) work?
```

### Reading the Picks
1. Create two commands.

    - Code with trigger `!example`: the code from the example above.
    - Code with trigger `$onInteraction[roles]`:
      ```
      $nomention
      $ephemeral
      You picked these role IDs: $getRoleSelectRoleIDs[]
      ```
2. Run `!example` and pick a role in the menu.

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
    Which roles can see the new channel?
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked these role IDs: 1158451248756457512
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
      $addLabel[roleLabel;Your team role]
      $addRoleSelect[roleField;Pick a role;1;1;no;roleLabel]
      ```
    - Code with trigger `$onInteraction[signupForm]`:
      ```
      $nomention
      $ephemeral
      Role ID: $input[roleField]
      ```
2. Run `!example`, click **Sign up**, pick a role and submit the modal.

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
    Role ID: 1158451248756457512
```

```admonish question title="What is this?"
How [`$addButton[]`](./addButton.md), [`$newModal[]`](./newModal.md), [`$addLabel[]`](./addLabel.md) and [`$input[]`](./input.md) work?
```

## Related Functions
- [`$addStringSelect[]`](./addStringSelect.md)
- [`$addUserSelect[]`](./addUserSelect.md)
- [`$addMentionableSelect[]`](./addMentionableSelect.md)
- [`$addSelectDefaultValue[]`](./addSelectDefaultValue.md)
