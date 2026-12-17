# $gcd
Returns the greatest common divisor of the provided whole numbers: the biggest number that divides all of them without a remainder.

## Syntax
```
$gcd[Number;Number;...]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The first number.
- `Number` `(Type: Integer || Flag: Required)`: The other numbers. Separate multiple numbers using `;`.

## Example
This example simplifies a fraction by dividing both of its parts by their greatest common divisor:
```
$nomention
$var[gcd;$gcd[$message[1];$message[2]]]
$message[1]/$message[2] simplified is $divide[$message[1];$var[gcd]]/$divide[$message[2];$var[gcd]]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 12 18
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    12/18 simplified is 2/3
```

```admonish info
Negative numbers are treated as positive, so `$gcd[-12;18]` returns `6`. If every number is `0`, the result is `0`.
```

```admonish tip
To get the least common multiple instead, use [`$lcm`](./lcm.md).
```

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$divide[]`](./divide.md) and [`$message[]`](./messageComplex.md) work?
```
