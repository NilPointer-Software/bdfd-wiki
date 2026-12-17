# $getStringSelectValues
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Returns the values of all options the user picked in a [string select menu](./addStringSelect.md), joined by a separator. The values are the ones set in [`$addStringSelectOption[]`](./addStringSelectOption.md), not the labels. Use it in the [`$onInteraction[]`](../callbacks/onInteractionComplex.md) command that runs when someone picks options in the menu.

## Syntax
```
$getStringSelectValues[Separator;(Limit)]
```

```admonish warning title="Only in Interactions"
This function only works in a command started by an interaction. Anywhere else, it fails with:

`` ❌ Function `$getStringSelectValues` at `2:24` returned an error: This function can only be used inside `$onInteraction` callback ``
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: The text put between the values. If left empty, `, ` is used.
- `Limit` `(Type: Integer || Flag: Vacantable)`: The maximum number of values to return. `0` or empty returns all of them.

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
      $addTextDisplay[Pick your favorite fruits:]
      $addActionRow[fruitRow]
      $addStringSelect[fruits;Choose up to 3 fruits;1;3;no;fruitRow]
      $addStringSelectOption[Apple;apple;;🍎;no;fruits]
      $addStringSelectOption[Banana;banana;;🍌;no;fruits]
      $addStringSelectOption[Cherry;cherry;;🍒;no;fruits]
      $addStringSelectOption[Grape;grape;;🍇;no;fruits]
      ```
    - Code with trigger `$onInteraction[fruits]`:
      ```
      $nomention
      $ephemeral
      You picked: $getStringSelectValues[]
      First two: $getStringSelectValues[/;2]
      ```
2. Run `!example`, then pick Apple, Cherry and Grape in the menu and close it.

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
    Pick your favorite fruits:
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  content: |
    You picked: apple, cherry, grape
    First two: apple/cherry
```

```admonish note title="Why $ephemeral?"
The menu is part of a Components V2 message, and only a Components V2 response can edit that message. [`$ephemeral`](./ephemeral.md) sends the text as a new hidden message instead. Use [`$responseMode[reply]`](./responseMode.md) to send it as a new message everyone can see.
```

```admonish question title="What is this?"
How [`$addStringSelect[]`](./addStringSelect.md), [`$addStringSelectOption[]`](./addStringSelectOption.md), [`$addActionRow[]`](./addActionRow.md), [`$addTextDisplay[]`](./addTextDisplay.md) and [`$ephemeral`](./ephemeral.md) work?
```

## Related Functions
- [`$getStringSelectCount`](./getStringSelectCount.md)
- [`$getStringSelectValue[]`](./getStringSelectValue.md)
