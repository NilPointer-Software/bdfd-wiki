# $getMentionableSelectUserID
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the ID of one user picked in a [mentionable select menu](./addMentionableSelect.md). Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks users or roles in the menu.

## Syntax
```
$getMentionableSelectUserID[Index]
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getMentionableSelectUserID` at `2:31` returned an error: This function can only be used inside `$onInteraction` callback ``
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The position of the user among the picked users, starting at `1`. Roles picked in the same menu are skipped, so `1` is always the first picked user. An index below `1` returns an error. An index higher than the number of picked users returns nothing.

```admonish info
It returns nothing when the interaction didn't come from a mentionable select menu, for example a button, a [user select menu](./addUserSelect.md) or a modal. To read a mentionable select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them. These include picked roles as well as users.
```

## Example
1. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addTextDisplay[Who should get the reward?]
      $addActionRow[pickRow]
      $addMentionableSelect[pickMembers;Choose users or roles;1;10;no;pickRow]
      ```
    - Code with trigger `$onInteraction[pickMembers]`:
      ```
      $nomention
      $ephemeral
      The reward goes to $username[$getMentionableSelectUserID[1]].
      ```
2. Run `!example`, then pick a role and a user in the menu and close it.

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
    Who should get the reward?
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    The reward goes to Kuba.
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addMentionableSelect[]`](./addMentionableSelect.md), [`$addActionRow[]`](./addActionRow.md), [`$username[]`](./usernameComplex.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getMentionableSelectUserCount`](./getMentionableSelectUserCount.md)
- [`$getMentionableSelectUserIDs[]`](./getMentionableSelectUserIDs.md)
