# $findNumbers
Returns every number found in the given text, in the order they appear, joined with a separator. Returns nothing if the text has no numbers.

## Syntax
```
$findNumbers[Text;(Separator)]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The text to search for numbers.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the numbers. Defaults to `, ` (a comma and a space). An empty separator joins the numbers with nothing in between.

## Example
This example finds the numbers in a message and adds them up with [`$listSum`](./listSum.md):
```
$nomention
Numbers: $findNumbers[$message]
Sum: $listSum[$findNumbers[$message]]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Order 12-3: 2 shirts at 9.99 each, -5 discount
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Numbers: 12, 3, 2, 9.99, -5
    Sum: 21.99
```

```admonish info
- A `-` counts as a minus sign only when it isn't right after a letter or a digit: `12-3` gives `12` and `3`, while ` -5` gives `-5`.
- Decimals use a dot (`9.99`). A comma splits a number, so `1,000` gives `1` and `000`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
