# $addCheckboxGroup
Adds a checkbox group to a [modal](./newModal.md) label. The user can tick any number of its options, within the limits you set. Add the options with [`$addCheckboxGroupOption[]`](./addCheckboxGroupOption.md). When the modal is submitted, [`$inputValues[Field ID]`](./inputValues.md) returns the values of every ticked option, and [`$input[Field ID]`](./input.md) returns the first one.

## Syntax
```
$addCheckboxGroup[Field ID;Min choices;Max choices;Label ID]
```

```admonish warning title="Limit"
A checkbox group needs between 1 and 10 options.
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID you pass to [`$addCheckboxGroupOption[]`](./addCheckboxGroupOption.md) to add options, and to [`$inputValues[]`](./inputValues.md) or [`$input[]`](./input.md) to read the choices. Must be between 1 and 100 characters and different from every other field ID in the modal.
- `Min choices` `(Type: Integer || Flag: Emptiable)`: The fewest options the user must tick, from 0 to 10. Defaults to `0`, which makes the field optional: the user can submit the modal without ticking anything.
- `Max choices` `(Type: Integer || Flag: Emptiable)`: The most options the user can tick, from 1 to 10. Defaults to the number of options.
- `Label ID` `(Type: String || Flag: Required)`: The ID of the label created with [`$addLabel[]`](./addLabel.md) that holds the checkbox group.

```admonish warning
- `Min choices` can't be greater than `Max choices`, and neither can be greater than the number of options the group has.
- Options ticked by default can't outnumber `Max choices`.
- [`$newModal[]`](./newModal.md) and [`$addLabel[]`](./addLabel.md) must come before this function, and a label holds exactly one component.

If the group breaks one of these rules, the bot doesn't open the modal and replies with an error instead, for example `⚠️ Checkbox Group "pings" requires 3 choices but has only 2 options`.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!pings`:
      ```
      $nomention
      Choose the pings you want.
      $addButton[no;pickPings;Choose pings;primary]
      ```
    - Code with trigger `$onInteraction[pickPings]`:
      ```
      $newModal[pingsForm;Ping Roles]
      $addLabel[pingsLabel;Which pings do you want?;Pick up to 2]
      $addCheckboxGroup[pings;0;2;pingsLabel]
      $addCheckboxGroupOption[Events;events;;no;pings]
      $addCheckboxGroupOption[Giveaways;giveaways;;no;pings]
      $addCheckboxGroupOption[Updates;updates;;no;pings]
      ```
    - Code with trigger `$onInteraction[pingsForm]`:
      ```
      $nomention
      You chose: $inputValues[pings]
      ```
2. Run `!pings`, click **Choose pings**, tick **Events** and **Updates** and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !pings
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Choose the pings you want.
     components:
       -
         - type: primary
           label: Choose pings
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       You chose: events, updates
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addLabel[]`](./addLabel.md), [`$addCheckboxGroupOption[]`](./addCheckboxGroupOption.md) and [`$inputValues[]`](./inputValues.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
