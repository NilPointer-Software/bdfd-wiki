# $addUserSelect
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds a user select menu, which lets the user pick members of the server. Discord fills in the list, so you don't add options. The menu can go in a Components V2 message, inside an [action row](./addActionRow.md), or in a [modal](./newModal.md), inside a [label](./addLabel.md).

## Syntax
```
$addUserSelect[Select Menu ID;Placeholder;Min Values;Max Values;Disabled;Action Row ID / Label ID]
```

```admonish warning title="Limit"
An action row holds one select menu and nothing else, so it can't also have buttons. A message can have at most 40 components.
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: The ID of the menu, up to 100 characters. In a message, picking users runs the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command with this ID. In a modal, it's the field ID you read with [`$input[]`](./input.md) or [`$inputValues[]`](./inputValues.md).
- `Placeholder` `(Type: String || Flag: Emptiable)`: The text shown while nothing is picked, up to 150 characters.
- `Min Values` `(Type: Integer || Flag: Emptiable)`: The fewest users the user must pick, from `0` to `25`. Empty means `0`.
- `Max Values` `(Type: Integer || Flag: Emptiable)`: The most users the user can pick, from `1` to `25`. Empty or `0` means `1`. `Min Values` can't be greater than `Max Values`.
- `Disabled` `(Type: Bool || Flag: Emptiable)`: If set to `yes`, the menu is shown but can't be used. Defaults to `no`.
- `Action Row ID / Label ID` `(Type: String || Flag: Required)`: In a message, the ID of the [action row](./addActionRow.md) to put the menu in. In a modal, the ID of the [label](./addLabel.md) to put it in.

```admonish tip
To have users already picked when the menu appears, use [`$addSelectDefaultValue[]`](./addSelectDefaultValue.md).
```

## Messages and Modals
- **In a message:** add an action row with [`$addActionRow[]`](./addActionRow.md) first and pass its ID. Read the picked user IDs with [`$getUserSelectUserIDs[]`](./getUserSelectUserIDs.md), [`$getUserSelectUserID[]`](./getUserSelectUserID.md) or [`$getUserSelectUserCount`](./getUserSelectUserCount.md) in the `$onInteraction[]` command.
- **In a modal:** add a label with [`$addLabel[]`](./addLabel.md) first and pass its ID. `Min Values` set to `0` makes the field optional. `Disabled` can't be `yes` in a modal. Read the picked user IDs with [`$input[]`](./input.md) (the first one) or [`$inputValues[]`](./inputValues.md) (all of them).

## Example
```
$nomention
$addTextDisplay[Who should join your team?]
$addActionRow[teamRow]
$addUserSelect[team;Pick up to 3 members;1;3;no;teamRow]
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
    Who should join your team?
```

Under the text, the message has a menu with the placeholder "Pick up to 3 members".

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md) and [`$addActionRow[]`](./addActionRow.md) work?
```

### Reading the Picks
1. Create two commands.

    - Code with trigger `!example`: the code from the example above.
    - Code with trigger `$onInteraction[team]`:
      ```
      $nomention
      $ephemeral
      You picked $getUserSelectUserCount member(s): $getUserSelectUserIDs[]
      ```
2. Run `!example` and pick two members in the menu.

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
    Who should join your team?
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked 2 member(s): 390515191819010058, 1009018156494368798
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
      $addLabel[friendsLabel;Friends to invite;You can leave this empty]
      $addUserSelect[friendsField;Pick up to 5 friends;0;5;no;friendsLabel]
      ```
    - Code with trigger `$onInteraction[signupForm]`:
      ```
      $nomention
      $ephemeral
      Invited: $inputValues[friendsField]
      ```
2. Run `!example`, click **Sign up**, pick two members and submit the modal.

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
    Invited: 390515191819010058, 1009018156494368798
```

```admonish question title="What is this?"
How [`$addButton[]`](./addButton.md), [`$newModal[]`](./newModal.md), [`$addLabel[]`](./addLabel.md) and [`$inputValues[]`](./inputValues.md) work?
```

## Related Functions
- [`$addStringSelect[]`](./addStringSelect.md)
- [`$addRoleSelect[]`](./addRoleSelect.md)
- [`$addMentionableSelect[]`](./addMentionableSelect.md)
- [`$addSelectDefaultValue[]`](./addSelectDefaultValue.md)
