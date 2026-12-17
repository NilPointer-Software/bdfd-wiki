# $getStringSelectValue
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the value of one option the user picked in a [string select menu](./addStringSelect.md): the value set in [`$addStringSelectOption[]`](./addStringSelectOption.md), not the label. Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks options in the menu.

## Syntax
```
$getStringSelectValue[Index]
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getStringSelectValue` at `2:25` returned an error: This function can only be used inside `$onInteraction` callback ``
```

### Parameters
- `Index` `(Type: Integer || Flag: Required)`: The position of the value among the picked ones, starting at `1`. An index below `1` returns an error. An index higher than the number of picked options returns nothing.

```admonish info
It returns nothing when the interaction didn't come from a string select menu, for example a button, a [user select menu](./addUserSelect.md) or a modal. To read a select menu inside a modal, use [`$input[]`](./input.md) for the first value or [`$inputValues[]`](./inputValues.md) for all of them.
```

```admonish tip
Menus made with [`$newSelectMenu[]`](./newSelectMenu.md) are string select menus too, so this function works with them as well.
```

## Example
1. Create two commands.

    - Code with trigger `!example`:
      ```
      $nomention
      $addTextDisplay[Pick your favorite fruit:]
      $addActionRow[fruitRow]
      $addStringSelect[fruit;Choose a fruit;1;1;no;fruitRow]
      $addStringSelectOption[Apple;apple;;🍎;no;fruit]
      $addStringSelectOption[Banana;banana;;🍌;no;fruit]
      $addStringSelectOption[Cherry;cherry;;🍒;no;fruit]
      $addStringSelectOption[Grape;grape;;🍇;no;fruit]
      ```
    - Code with trigger `$onInteraction[fruit]`:
      ```
      $nomention
      $ephemeral
      You picked $getStringSelectValue[1].
      ```
2. Run `!example`, then pick Cherry in the menu.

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
    Pick your favorite fruit:
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked cherry.
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addStringSelect[]`](./addStringSelect.md), [`$addStringSelectOption[]`](./addStringSelectOption.md), [`$addActionRow[]`](./addActionRow.md), [`$addTextDisplay[]`](./addTextDisplay.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getStringSelectCount`](./getStringSelectCount.md)
- [`$getStringSelectValues[]`](./getStringSelectValues.md)
