# $pow
Raises `Base` to the power of `Exponent`, which means multiplying `Exponent` copies of `Base` together. Whole exponents give exact results, even for very long numbers.

## Syntax
```
$pow[Base;Exponent]
```

### Parameters
- `Base` `(Type: String || Flag: Required)`: The number to raise, between `-2^128` and `2^128`.
- `Exponent` `(Type: Integer | Float || Flag: Required)`: The power to raise `Base` to. A whole number must be between `-10000` and `10000`.

## Example
This example raises the first number to the power of the second one:
```
$nomention
$message[1] to the power of $message[2] is $pow[$message[1];$message[2]]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 2 100
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    2 to the power of 100 is 1267650600228229401496703205376
```

```admonish info
- A negative exponent divides instead: `$pow[2;-2]` returns `0.25`.
- An exponent with decimals gives a result rounded to 10 decimal places: `$pow[2;0.5]` returns `1.4142135624`, the square root of 2.
- Results are shown with up to 10 decimal places. Smaller results return `0`.
```

```admonish warning
The function returns an error if:
- `Base` is negative and `Exponent` isn't a whole number.
- `Base` is `0` and `Exponent` is negative.
- The result is too large (more than about 1200 digits, or about 300 digits when `Exponent` has decimals).
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
