# $getRoleSelectRoleIDs
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the IDs of all roles the user picked in a [role select menu](./addRoleSelect.md), joined by a separator. Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks roles in the menu.

## Syntax
```
$getRoleSelectRoleIDs[Separator;(Limit)]
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getRoleSelectRoleIDs` at `2:23` returned an error: This function can only be used inside `$onInteraction` callback ``
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The text put between the role IDs. If left empty, `, ` is used.
- `Limit` `(Type: Integer || Flag: Vacantable)`: The maximum number of role IDs to return. `0` or empty returns all of them.

```admonish info
It returns nothing when the interaction didn't come from a role select menu, for example a button, a [mentionable select menu](./addMentionableSelect.md) or a modal. To read a role select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them.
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
      Picked role IDs: $getRoleSelectRoleIDs[]
      First two: $getRoleSelectRoleIDs[/;2]
      ```
2. Run `!example`, then pick three roles in the menu and close it.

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
    Picked role IDs: 1300000000000000001, 1300000000000000002, 1300000000000000003
    First two: 1300000000000000001/1300000000000000002
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addRoleSelect[]`](./addRoleSelect.md), [`$addActionRow[]`](./addActionRow.md), [`$addTextDisplay[]`](./addTextDisplay.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getRoleSelectRoleCount`](./getRoleSelectRoleCount.md)
- [`$getRoleSelectRoleID[]`](./getRoleSelectRoleID.md)
