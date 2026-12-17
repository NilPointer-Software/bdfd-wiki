# $addRadioGroupOption
Adds an option to a radio group created with [`$addRadioGroup[]`](./addRadioGroup.md). The user can pick only one option of a radio group.

## Syntax
```
$addRadioGroupOption[Label;Value;Description;Default;Group ID]
```

```admonish warning title="Limit"
A radio group needs between 2 and 10 options. With fewer than 2, the bot doesn't open the modal and replies with an error instead:
`⚠️ Radio Group "size" needs at least 2 options — use $addRadioGroupOption to add them`
```

### Parameters
- `Label` `(Type: String || Flag: Required)`: The text shown next to the option. Must be between 1 and 100 characters.
- `Value` `(Type: String || Flag: Required)`: What [`$input[]`](./input.md) returns when the user picks this option. Must be between 1 and 100 characters and unique within the group. The user doesn't see it.
- `Description` `(Type: String || Flag: Emptiable)`: Smaller text shown under the label. Can't be longer than 100 characters.
- `Default` `(Type: Bool || Flag: Emptiable)`: Whether the option starts selected. Defaults to `no`. Only one option of a group can be selected by default.
- `Group ID` `(Type: String || Flag: Required)`: The `Field ID` of the radio group to add the option to. The group must be created earlier in the same command.

```admonish warning
The function returns an error when:
- no radio group with that `Group ID` was created before it: `Radio Group with ID "size" does not exist`;
- the value is already used in the group: `Option value "small" is already used in this group`;
- a second option is selected by default: `Only one radio group option can be selected by default`.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!order`:
      ```
      $nomention
      Ready to order?
      $addButton[no;order;Choose a size;primary]
      ```
    - Code with trigger `$onInteraction[order]`:
      ```
      $newModal[sizeForm;Pizza Order]
      $addLabel[sizeLabel;Pizza size]
      $addRadioGroup[size;yes;sizeLabel]
      $addRadioGroupOption[Small;small;25 cm;no;size]
      $addRadioGroupOption[Medium;medium;30 cm;yes;size]
      $addRadioGroupOption[Large;large;40 cm;no;size]
      ```
    - Code with trigger `$onInteraction[sizeForm]`:
      ```
      $nomention
      You ordered a $input[size] pizza.
      ```
2. Run `!order` and click **Choose a size**. **Medium** is already selected. Pick **Large** instead and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !order
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Ready to order?
     components:
       -
         - type: primary
           label: Choose a size
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       You ordered a large pizza.
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addLabel[]`](./addLabel.md), [`$addRadioGroup[]`](./addRadioGroup.md) and [`$input[]`](./input.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
