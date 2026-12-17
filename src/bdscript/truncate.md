# $truncate
Cuts a number to the given number of decimal places without rounding it.

## Syntax
```
$truncate[Number;(Decimals)]
```

### Parameters
- `Number` `(Type: Float | Integer || Flag: Required)`: The number to cut.
- `Decimals` `(Type: Integer || Flag: Vacantable)`: The number of decimal places to keep, from `0` to `10`. Defaults to `0`, which keeps only the whole part.

## Example
This example shows the difference between cutting and rounding a number:
```
$nomention
Truncated: $truncate[$message;2]
Rounded: $round[$message;2]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 2.999
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Truncated: 2.99
    Rounded: 3
```

```admonish info
Negative numbers are cut towards zero, so `$truncate[-2.7]` returns `-2`, while [`$floor`](./floor.md) would return `-3`.
```

```admonish question title="What is this?"
How [`$round`](./round.md) and [`$message`](./message.md) work?
```
