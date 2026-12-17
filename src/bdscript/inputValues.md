# $inputValues
Returns every value the user entered in a [modal](./newModal.md) field, joined by a separator. Use it in the `$onInteraction[]` command that runs when the modal is submitted.

[`$input[]`](./input.md) returns only the first value of a field. `$inputValues[]` returns all of them:
- a select menu in the modal: every value the user picked (for user, role, mentionable and channel select menus, their IDs);
- a checkbox group added with [`$addCheckboxGroup[]`](./addCheckboxGroup.md): the values of every ticked option;
- a file upload added with [`$addFileUpload[]`](./addFileUpload.md): the links to every uploaded file. They stop working 24 hours after the upload.

Fields that hold one value, such as a text input or a radio group, return that value, the same as `$input[]`.

## Syntax
```
$inputValues[Input ID;(Separator)]
```

```admonish warning title="Only in Modal Submits"
This function only works in a command started by a modal submission. Anywhere else, it fails with:

`` ❌ Function `$inputValues` at `2:26` returned an error: This function can be only used in `$onInteraction` callback ``

In a command started by a slash command, button or select menu, the error ends with `This function can be only used when responding to a modal submit` instead.
```

### Parameters
- `Input ID` `(Type: String || Flag: Required)`: The `Field ID` (or select menu ID) of the modal field to read. If the modal has no field with this ID, or the user left it empty, the function returns nothing.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the values. Defaults to `, `.

```admonish info
The select menu functions such as [`$getStringSelectValues[]`](./getStringSelectValues.md) or [`$getRoleSelectRoleIDs[]`](./getRoleSelectRoleIDs.md) only read select menus in messages. To read a select menu inside a modal, use `$inputValues[]`.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!games`:
      ```
      $nomention
      Tell us what you play.
      $addButton[no;games;Pick games;primary]
      ```
    - Code with trigger `$onInteraction[games]`:
      ```
      $newModal[gamesForm;Your Games]
      $addLabel[gamesLabel;Which games do you play?]
      $addStringSelect[gamesSelect;Pick up to 3;1;3;no;gamesLabel]
      $addStringSelectOption[Minecraft;minecraft;;;no;gamesSelect]
      $addStringSelectOption[Chess;chess;;;no;gamesSelect]
      $addStringSelectOption[Valorant;valorant;;;no;gamesSelect]
      $addStringSelectOption[Rocket League;rocket-league;;;no;gamesSelect]
      ```
    - Code with trigger `$onInteraction[gamesForm]`:
      ```
      $nomention
      You play: $inputValues[gamesSelect]
      With a custom separator: $inputValues[gamesSelect;/]
      Only the first one: $input[gamesSelect]
      ```
2. Run `!games` and click **Pick games**. Pick **Minecraft**, **Chess** and **Valorant** and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !games
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Tell us what you play.
     components:
       -
         - type: primary
           label: Pick games
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       You play: minecraft, chess, valorant
       With a custom separator: minecraft/chess/valorant
       Only the first one: minecraft
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addLabel[]`](./addLabel.md), [`$addStringSelect[]`](./addStringSelect.md), [`$addStringSelectOption[]`](./addStringSelectOption.md) and [`$input[]`](./input.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
