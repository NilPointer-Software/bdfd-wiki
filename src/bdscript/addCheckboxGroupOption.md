# $addCheckboxGroupOption
Adds an option to a checkbox group created with [`$addCheckboxGroup[]`](./addCheckboxGroup.md).

## Syntax
```
$addCheckboxGroupOption[Label;Value;Description;Default;Group ID]
```

```admonish warning title="Limit"
A checkbox group can have at most 10 options.
```

### Parameters
- `Label` `(Type: String || Flag: Required)`: The text shown next to the checkbox. Must be between 1 and 100 characters.
- `Value` `(Type: String || Flag: Required)`: What [`$inputValues[]`](./inputValues.md) and [`$input[]`](./input.md) return when the option is ticked. Must be between 1 and 100 characters and unique within the group. The user doesn't see it.
- `Description` `(Type: String || Flag: Emptiable)`: Smaller text shown under the label. Can't be longer than 100 characters.
- `Default` `(Type: Bool || Flag: Emptiable)`: Whether the option starts ticked. Defaults to `no`.
- `Group ID` `(Type: String || Flag: Required)`: The `Field ID` of the checkbox group to add the option to. The group must be created earlier in the same command.

```admonish warning
Options ticked by default can't outnumber the group's `Max choices`. If they do, the bot doesn't open the modal and replies with an error instead.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!pizza`:
      ```
      $nomention
      Build your pizza!
      $addButton[no;pizza;Order;primary]
      ```
    - Code with trigger `$onInteraction[pizza]`:
      ```
      $newModal[pizzaForm;Pizza Order]
      $addLabel[toppingsLabel;Toppings;Pick 1 to 3]
      $addCheckboxGroup[toppings;1;3;toppingsLabel]
      $addCheckboxGroupOption[Cheese;cheese;Extra mozzarella;yes;toppings]
      $addCheckboxGroupOption[Mushrooms;mushrooms;;no;toppings]
      $addCheckboxGroupOption[Olives;olives;Black olives;no;toppings]
      $addCheckboxGroupOption[Pineapple;pineapple;;no;toppings]
      ```
    - Code with trigger `$onInteraction[pizzaForm]`:
      ```
      $nomention
      Your pizza: $inputValues[toppings]
      ```
2. Run `!pizza` and click **Order**. **Cheese** is already ticked. Tick **Olives** too and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !pizza
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Build your pizza!
     components:
       -
         - type: primary
           label: Order
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Your pizza: cheese, olives
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addLabel[]`](./addLabel.md), [`$addCheckboxGroup[]`](./addCheckboxGroup.md) and [`$inputValues[]`](./inputValues.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
