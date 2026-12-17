# $addCheckbox
Adds a single checkbox to a [modal](./newModal.md) label. When the modal is submitted, [`$input[Field ID]`](./input.md) returns `true` if the checkbox was ticked and `false` if it wasn't.

## Syntax
```
$addCheckbox[Field ID;Checked;Label ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID you pass to [`$input[]`](./input.md) to read the checkbox. Must be between 1 and 100 characters and different from every other field ID in the modal.
- `Checked` `(Type: Bool || Flag: Emptiable)`: Whether the checkbox starts ticked. Defaults to `no`.
- `Label ID` `(Type: String || Flag: Required)`: The ID of the label created with [`$addLabel[]`](./addLabel.md) that holds the checkbox. The label's text is shown next to the checkbox.

```admonish info
A checkbox can't be required: the user can always submit the modal without ticking it. Check the value in the `$onInteraction[]` command instead, like the example below does.
```

```admonish warning
- [`$newModal[]`](./newModal.md) and [`$addLabel[]`](./addLabel.md) must come before this function. Otherwise it returns an error, such as `Modal needs to be created first` or `Label with ID "agreeLabel" does not exist, create it with $addLabel first`.
- A label holds exactly one component, so each checkbox needs its own label.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!rules`:
      ```
      $nomention
      Read the rules, then confirm.
      $addButton[no;rules;Confirm;success]
      ```
    - Code with trigger `$onInteraction[rules]`:
      ```
      $newModal[rulesForm;Server Rules]
      $addTextDisplay[1. Be kind. 2. No spam.]
      $addLabel[agreeLabel;I have read the rules]
      $addCheckbox[agree;no;agreeLabel]
      ```
    - Code with trigger `$onInteraction[rulesForm]`:
      ```
      $nomention
      $if[$input[agree]==true]
      Thanks, you're all set!
      $else
      Tick the box to continue.
      $endif
      ```
2. Run `!rules`, click **Confirm**, tick **I have read the rules** and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !rules
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Read the rules, then confirm.
     components:
       -
         - type: success
           label: Confirm
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Thanks, you're all set!
   ```
   If you submit the modal without ticking the box, the bot replies `Tick the box to continue.` instead.

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addTextDisplay[]`](./addTextDisplay.md), [`$addLabel[]`](./addLabel.md), [`$input[]`](./input.md), [`$if`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
