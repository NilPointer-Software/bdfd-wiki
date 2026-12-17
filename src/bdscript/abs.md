# $abs
Returns the absolute value of a number, which is the number without its minus sign.

## Syntax
```
$abs[Number]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The number to get the absolute value of.

## Example
This example shows how far apart two numbers are, no matter which one is bigger:
```
$nomention
Difference: $abs[$sub[$message[1];$message[2]]]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 3 10
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Difference: 7
```

```admonish question title="What is this?"
How [`$sub[]`](./sub.md) and [`$message[]`](./messageComplex.md) work?
```
