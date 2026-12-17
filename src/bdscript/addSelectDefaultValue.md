# $addSelectDefaultValue
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Makes a user, role or channel already picked when a select menu appears. It works with menus made with [`$addUserSelect[]`](./addUserSelect.md), [`$addRoleSelect[]`](./addRoleSelect.md), [`$addMentionableSelect[]`](./addMentionableSelect.md) and `$addChannelSelect[]`, in a message or in a modal. Call it after the menu is added, once for each user, role or channel.

## Syntax
```
$addSelectDefaultValue[Select Menu ID;ID;(Type)]
```

### Parameters
- `Select Menu ID` `(Type: String || Flag: Required)`: The ID of the select menu, as given to the function that added it earlier in the same command.
- `ID` `(Type: Snowflake || Flag: Required)`: The ID of the user, role or channel to pick.
- `Type` `(Type: Enum || Flag: Vacantable)`: What the ID belongs to: `user`, `role` or `channel`. **Needed for mentionable select menus**, which take `user` or `role`. Other menus know their type, so you can leave it empty; if you set it, it must match the menu.

```admonish warning title="Limits"
- A menu can't have more default values than its `Max Values`.
- If a menu has default values, it needs at least as many as its `Min Values`. Otherwise the bot replies with an error instead of the message, for example:
  `⚠️ User Select Menu "reviewers" has 1 default values but needs at least 2 selected`
- The same ID can't be added twice to one menu.
```

```admonish info
String select menus don't take default values from this function. Use the `Default` argument of [`$addStringSelectOption[]`](./addStringSelectOption.md) instead.
```

```admonish warning title="Errors"
The function stops the command with an error when:
- no user, role, mentionable or channel select menu with that ID was added earlier in the command,
- a mentionable select menu gets no `Type`: `mentionable select menus need the type of the default value: user or role`,
- the `Type` doesn't fit the menu, for example `a User Select Menu can't have a role as its default value`,
- the menu already has as many default values as its `Max Values`,
- the ID is already a default value of the menu, for example `390515191819010058 is already a default value of this select menu`.
```

## Example
```
$nomention
$addTextDisplay[Who should review your report?]
$addActionRow[reviewRow]
$addUserSelect[reviewers;Pick reviewers;1;2;no;reviewRow]
$addSelectDefaultValue[reviewers;$authorID]
$addActionRow[notifyRow]
$addMentionableSelect[notify;Who gets notified?;1;3;no;notifyRow]
$addSelectDefaultValue[notify;$authorID;user]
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
    Who should review your report?
```

Under the text, the message has two menus, and Kuba is already picked in both.

```admonish question title="What is this?"
How [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md), [`$addUserSelect[]`](./addUserSelect.md), [`$addMentionableSelect[]`](./addMentionableSelect.md) and [`$authorID`](./authorID.md) work?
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
      $addLabel[hostLabel;Event host]
      $addUserSelect[hostField;Pick the host;1;1;no;hostLabel]
      $addSelectDefaultValue[hostField;$authorID]
      ```
    - Code with trigger `$onInteraction[signupForm]`:
      ```
      $nomention
      $ephemeral
      Host: $input[hostField]
      ```
2. Run `!example` and click **Sign up**. The modal opens with you already picked as the host. Submit it without changes.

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
    Host: 390515191819010058
```

```admonish question title="What is this?"
How [`$addButton[]`](./addButton.md), [`$newModal[]`](./newModal.md), [`$addLabel[]`](./addLabel.md) and [`$input[]`](./input.md) work?
```

## Related Functions
- [`$addUserSelect[]`](./addUserSelect.md)
- [`$addRoleSelect[]`](./addRoleSelect.md)
- [`$addMentionableSelect[]`](./addMentionableSelect.md)
