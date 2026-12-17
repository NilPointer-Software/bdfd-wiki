# $addRadioGroup
Adds a radio group to a [modal](./newModal.md) label. The user picks one of its options. Add the options with [`$addRadioGroupOption[]`](./addRadioGroupOption.md). When the modal is submitted, [`$input[Field ID]`](./input.md) returns the value of the chosen option, or nothing if the user didn't pick one.

## Syntax
```
$addRadioGroup[Field ID;Required;Label ID]
```

```admonish warning title="Limit"
A radio group needs between 2 and 10 options. With fewer than 2, the bot doesn't open the modal and replies with an error instead:
`⚠️ Radio Group "team" needs at least 2 options — use $addRadioGroupOption to add them`
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID you pass to [`$addRadioGroupOption[]`](./addRadioGroupOption.md) to add options, and to [`$input[]`](./input.md) to read the choice. Must be between 1 and 100 characters and different from every other field ID in the modal.
- `Required` `(Type: Bool || Flag: Required)`: If set to `yes`, the user must pick an option before submitting the modal. If set to `no`, they can leave it empty.
- `Label ID` `(Type: String || Flag: Required)`: The ID of the label created with [`$addLabel[]`](./addLabel.md) that holds the radio group.

```admonish warning
[`$newModal[]`](./newModal.md) and [`$addLabel[]`](./addLabel.md) must come before this function, and a label holds exactly one component.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!team`:
      ```
      $nomention
      Join a team for the tournament.
      $addButton[no;joinTeam;Join;primary]
      ```
    - Code with trigger `$onInteraction[joinTeam]`:
      ```
      $newModal[teamForm;Tournament]
      $addLabel[teamLabel;Your team;Leave it empty to be placed in one]
      $addRadioGroup[team;no;teamLabel]
      $addRadioGroupOption[Red;red;;no;team]
      $addRadioGroupOption[Blue;blue;;no;team]
      ```
    - Code with trigger `$onInteraction[teamForm]`:
      ```
      $nomention
      $if[$input[team]==]
      We'll place you in a team.
      $else
      You joined team $input[team]!
      $endif
      ```
2. Run `!team`, click **Join**, pick **Blue** and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !team
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Join a team for the tournament.
     components:
       -
         - type: primary
           label: Join
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       You joined team blue!
   ```
   If you submit the modal without picking a team, the bot replies `We'll place you in a team.` instead.

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addLabel[]`](./addLabel.md), [`$addRadioGroupOption[]`](./addRadioGroupOption.md), [`$input[]`](./input.md), [`$if`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
