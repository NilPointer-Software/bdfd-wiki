# $addLabel
Adds a labelled field to a [modal](./newModal.md). A label shows a title and an optional description, and holds one component: a radio group, a checkbox group, a checkbox, a file upload or a select menu. To put a component in the label, pass the label's ID to the function that creates the component.

## Syntax
```
$addLabel[Label ID;Label;(Description)]
```

```admonish warning title="Limit"
A modal can have at most 5 fields. Labels, text inputs added with [`$addTextInput[]`](./addTextInput.md), text displays added with [`$addTextDisplay[]`](./addTextDisplay.md) and image uploads added with [`$addImageUpload[]`](./addImageUpload.md) all count towards this limit.
```

### Parameters
- `Label ID` `(Type: String || Flag: Required)`: The ID you pass to a component function to put that component in this label. It must be unique within the modal and isn't shown to the user.
- `Label` `(Type: String || Flag: Required)`: The title shown above the component. Must be between 1 and 45 characters.
- `Description` `(Type: String || Flag: Vacantable)`: Smaller text shown under the title. Can't be longer than 100 characters.

### Components for a Label
Each label holds exactly one of these. Add the label first, then the component:
- [`$addRadioGroup[]`](./addRadioGroup.md): pick one option.
- [`$addCheckboxGroup[]`](./addCheckboxGroup.md): pick any number of options.
- [`$addCheckbox[]`](./addCheckbox.md): a single yes/no checkbox.
- [`$addFileUpload[]`](./addFileUpload.md): upload files.
- A select menu, by passing the label's ID as the `Action Row ID / Label ID` argument of [`$addStringSelect[]`](./addStringSelect.md), [`$addUserSelect[]`](./addUserSelect.md), [`$addRoleSelect[]`](./addRoleSelect.md) or [`$addMentionableSelect[]`](./addMentionableSelect.md).

```admonish warning
Every label needs a component. If a label is still empty when the command ends, the bot doesn't open the modal and replies with an error instead:
`⚠️ Label "How was the event?" needs a component — pass its Label ID to a select menu, $addFileUpload, $addRadioGroup, $addCheckboxGroup or $addCheckbox`
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!feedback`:
      ```
      $nomention
      Tell us how the event went.
      $addButton[no;feedback;Give feedback;primary]
      ```
    - Code with trigger `$onInteraction[feedback]`:
      ```
      $newModal[feedbackForm;Event Feedback]
      $addLabel[ratingLabel;How was the event?;Pick one answer]
      $addRadioGroup[rating;yes;ratingLabel]
      $addRadioGroupOption[Great;great;;no;rating]
      $addRadioGroupOption[Okay;okay;;no;rating]
      $addRadioGroupOption[Not for me;bad;;no;rating]
      $addLabel[newsLabel;Remind me of the next event]
      $addCheckbox[news;no;newsLabel]
      ```
    - Code with trigger `$onInteraction[feedbackForm]`:
      ```
      $nomention
      Rating: $input[rating]
      Reminder: $input[news]
      ```
2. Run `!feedback`, click **Give feedback**, pick **Great**, tick **Remind me of the next event** and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !feedback
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Tell us how the event went.
     components:
       -
         - type: primary
           label: Give feedback
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Rating: great
       Reminder: true
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addRadioGroup[]`](./addRadioGroup.md), [`$addRadioGroupOption[]`](./addRadioGroupOption.md), [`$addCheckbox[]`](./addCheckbox.md) and [`$input[]`](./input.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
