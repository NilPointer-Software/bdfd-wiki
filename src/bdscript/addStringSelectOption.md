# $addStringSelectOption
<div class="functionTags">
  <span id="ComponentTag">Components v2</span>
</div>

Adds an option to a string select menu made with [`$addStringSelect[]`](./addStringSelect.md). It works for menus in a message and in a modal. Call it after `$addStringSelect[]`, once for each option.

## Syntax
```
$addStringSelectOption[Label;Value;Description;Emoji;Default;Select Menu ID]
```

```admonish warning title="Limit"
A select menu can have at most 25 options.
```

### Parameters
- `Label` `(Type: String || Flag: Required)`: The name of the option shown to the user, up to 100 characters.
- `Value` `(Type: String || Flag: Required)`: The value your bot gets when this option is picked, up to 100 characters. The user doesn't see it. **Every option in a menu needs a different value.**
- `Description` `(Type: String || Flag: Emptiable)`: Smaller text shown under the label, up to 100 characters.
- `Emoji` `(Type: String || Flag: Emptiable)`: An emoji shown next to the label: a Unicode emoji such as `🍎`, or the ID of a custom emoji (only the number, not `<:name:ID>`).
- `Default` `(Type: Bool || Flag: Emptiable)`: If set to `yes`, the option is already picked when the menu appears. Defaults to `no`. A menu can't have more default options than its `Max Values`.
- `Select Menu ID` `(Type: String || Flag: Required)`: The ID of the string select menu, as given to [`$addStringSelect[]`](./addStringSelect.md) earlier in the same command.

```admonish info
This function only adds options to menus made with [`$addStringSelect[]`](./addStringSelect.md) in the same command. For menus made with [`$newSelectMenu[]`](./newSelectMenu.md), use [`$addSelectMenuOption[]`](./addSelectMenuOption.md).
```

## Example
```
$nomention
$addContainer[box;#5865F2]
$addTextDisplay[Which notifications do you want?;box]
$addActionRow[pingRow;box]
$addStringSelect[pings;Pick up to 2;;2;no;pingRow]
$addStringSelectOption[Announcements;news;Big updates only;📢;yes;pings]
$addStringSelectOption[Events;events;Game nights and contests;🎉;no;pings]
$addStringSelectOption[Polls;polls;;📊;no;pings]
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
  content: <none>
  embed:
    description: Which notifications do you want?
    color: "#5865F2"
```

Inside the container, the menu shows three options with their emojis. **Announcements** is already picked, and the user can pick up to two. `Min Values` is empty, so the user can also pick none.

```admonish question title="What is this?"
How [`$addContainer[]`](./addContainer.md), [`$addTextDisplay[]`](./addTextDisplay.md), [`$addActionRow[]`](./addActionRow.md) and [`$addStringSelect[]`](./addStringSelect.md) work?
```

## Related Functions
- [`$getStringSelectValues[]`](./getStringSelectValues.md)
- [`$getStringSelectValue[]`](./getStringSelectValue.md)
- [`$getStringSelectCount`](./getStringSelectCount.md)
