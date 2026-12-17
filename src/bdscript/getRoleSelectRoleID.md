# $getRoleSelectRoleID
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the ID of one role the user picked in a [role select menu](./addRoleSelect.md). Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks roles in the menu.

## Syntax
```
$getRoleSelectRoleID[Index]
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getRoleSelectRoleID` at `2:24` returned an error: This function can only be used inside `$onInteraction` callback ``
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The position of the role among the picked ones, starting at `1`. An index below `1` returns an error. An index higher than the number of picked roles returns nothing.

```admonish info
It returns nothing when the interaction didn't come from a role select menu, for example a button, a [mentionable select menu](./addMentionableSelect.md) or a modal. To read a role select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them.
```

## Example
1. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addTextDisplay[Pick your favorite role]
      $addActionRow[roleRow]
      $addRoleSelect[favoriteRole;Choose a role;1;1;no;roleRow]
      ```
    - Code with trigger `$onInteraction[favoriteRole]`:
      ```
      $nomention
      $ephemeral
      Your favorite role is $roleName[$getRoleSelectRoleID[1]].
      ```
2. Run `!example`, then pick a role in the menu.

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
    Pick your favorite role
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    Your favorite role is Moderator.
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addRoleSelect[]`](./addRoleSelect.md), [`$addActionRow[]`](./addActionRow.md), [`$roleName[]`](./roleName.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getRoleSelectRoleCount`](./getRoleSelectRoleCount.md)
- [`$getRoleSelectRoleIDs[]`](./getRoleSelectRoleIDs.md)
