# $lcm
Returns the least common multiple of the provided whole numbers: the smallest positive number that each of them divides without a remainder.

## Syntax
```
$lcm[Number;Number;...]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The first number.
- `Number` `(Type: Integer || Flag: Required)`: The other numbers. Separate multiple numbers using `;`.

## Example
This example works out how often two repeating timers ring at the same time:
```
$nomention
A timer that rings every $message[1] minutes and one that rings every $message[2] minutes ring together every $lcm[$message[1];$message[2]] minutes.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 4 6
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    A timer that rings every 4 minutes and one that rings every 6 minutes ring together every 12 minutes.
```

```admonish info
Negative numbers are treated as positive, so `$lcm[-4;6]` returns `12`. If any of the numbers is `0`, the result is `0`. A result that is too large to calculate returns an error.
```

```admonish tip
To get the greatest common divisor instead, use [`$gcd`](./gcd.md).
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
