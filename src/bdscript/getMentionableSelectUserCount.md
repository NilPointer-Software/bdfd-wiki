# $getMentionableSelectUserCount
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns how many users the user picked in a [mentionable select menu](./addMentionableSelect.md). Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks users or roles in the menu.

## Syntax
```
$getMentionableSelectUserCount
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getMentionableSelectUserCount` at `2:31` returned an error: This function can only be used inside `$onInteraction` callback ``
```

```admonish info
- Only users are counted. Roles picked in the same menu are skipped.
- It returns `0` when the interaction didn't come from a mentionable select menu, for example a button, a [user select menu](./addUserSelect.md) or a modal. To read a mentionable select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them. These include picked roles as well as users.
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
      You picked $getMentionableSelectUserCount user(s).
      ```
2. Run `!example`, then pick two users and one role in the menu and close it.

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
    You picked 2 user(s).
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addMentionableSelect[]`](./addMentionableSelect.md), [`$addActionRow[]`](./addActionRow.md), [`$addTextDisplay[]`](./addTextDisplay.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getMentionableSelectUserID[]`](./getMentionableSelectUserID.md)
- [`$getMentionableSelectUserIDs[]`](./getMentionableSelectUserIDs.md)
