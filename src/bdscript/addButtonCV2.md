# $addButtonCV2

Adds a button to the message. Components v2 feature.

## Syntax
```
$addButtonCV2[Button ID/URL/SKU ID;Label;Style;Disabled;Emoji;Action row ID / Section ID]
```

### Parameters
- `Button ID/URL/SKU ID` `(Type: String, URL || Flag: Required)`: Button ID/URL. The ID is used in the command trigger. Premium buttons use the ID of the SKU they sell and can't have a label or emoji.
- `Label` `(Type: String || Flag: Emptiable)`: The text displayed on the button. Leave it empty for premium buttons.
- `Style` `(Type: Enum || Flag: Emptiable)`: The button style. Available styles:
  - `primary`
  - `secondary`
  - `success`
  - `danger`
  - `link`
  - `premium`
- `Disabled` `(Type: Bool || Flag: Emptiable)`
- `Emoji` `(Type: Emoji || Flag: Emptiable)`
- `Action row ID / Section ID` `(Type: String || Flag: Required)`

## Example
```
$nomention
$addActionRow[actionRowID]
$addButtonCV2[ButtonID;Open guide;primary;yes;👍;actionRowID]
```
