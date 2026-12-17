# $percentage
Returns what percentage `Part` is of `Total`, without the `%` sign.

## Syntax
```
$percentage[Part;Total;(Decimals)]
```

### Parameters
- `Part` `(Type: Integer | Float || Flag: Required)`: The part of the total.
- `Total` `(Type: Integer | Float || Flag: Required)`: The total. Can't be `0`.
- `Decimals` `(Type: Integer || Flag: Vacantable)`: The number of decimal places to round to, from `0` to `10`. Defaults to `2`.

## Example
This example shows how many questions the user answered correctly as a percentage:
```
$nomention
You answered $message[1] out of $message[2] questions correctly ($percentage[$message[1];$message[2]]%).
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 7 9
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You answered 7 out of 9 questions correctly (77.78%).
```

```admonish info
Zeros at the end of the result are removed, so `$percentage[1;2]` returns `50`, not `50.00`. `Part` can be bigger than `Total`, which gives a result above `100`.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
