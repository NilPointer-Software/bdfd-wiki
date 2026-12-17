# $getRoleSelectRoleCount
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns how many roles the user picked in a [role select menu](./addRoleSelect.md). Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks roles in the menu.

## Syntax
```
$getRoleSelectRoleCount
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getRoleSelectRoleCount` at `2:24` returned an error: This function can only be used inside `$onInteraction` callback ``
```

```admonish info
It returns `0` when the interaction didn't come from a role select menu, for example a button, a [mentionable select menu](./addMentionableSelect.md) or a modal. To read a role select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them.
```

## Example
1. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addTextDisplay[Pick the roles you want]
      $addActionRow[roleRow]
      $addRoleSelect[pickRoles;Choose roles;1;5;no;roleRow]
      ```
    - Code with trigger `$onInteraction[pickRoles]`:
      ```
      $nomention
      $ephemeral
      You picked $getRoleSelectRoleCount role(s).
      ```
2. Run `!example`, then pick two roles in the menu and close it.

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
    Pick the roles you want
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked 2 role(s).
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addRoleSelect[]`](./addRoleSelect.md), [`$addActionRow[]`](./addActionRow.md), [`$addTextDisplay[]`](./addTextDisplay.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getRoleSelectRoleID[]`](./getRoleSelectRoleID.md)
- [`$getRoleSelectRoleIDs[]`](./getRoleSelectRoleIDs.md)
