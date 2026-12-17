# $convertBase
Converts a whole number from one base to another, for example `ff` from base 16 (hexadecimal) to `255` in base 10 (decimal).

## Syntax
```
$convertBase[Number;From base;To base]
```

### Parameters
- `Number` `(Type: String || Flag: Required)`: The whole number to convert, written in `From base`. Base 16 also accepts a `#` or `0x` prefix, base 8 a `0o` prefix and base 2 a `0b` prefix.
- `From base` `(Type: Integer || Flag: Required)`: The base `Number` is written in, from `2` to `36`.
- `To base` `(Type: Integer || Flag: Required)`: The base to convert `Number` to, from `2` to `36`.

## Example
This example converts a hex color code to decimal and binary:
```
$nomention
Hex: $message
Decimal: $convertBase[$message;16;10]
Binary: $convertBase[$message;16;2]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example #E67E22
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Hex: #E67E22
    Decimal: 15105570
    Binary: 111001100111111000100010
```

```admonish info
- Bases above 10 use the letters `a` to `z` for the digits after `9`. Letters in `Number` can be uppercase or lowercase, and the result always uses lowercase, so `$convertBase[255;10;16]` returns `ff`.
- Negative numbers keep their minus sign: `$convertBase[-255;10;16]` returns `-ff`.
- Numbers aren't limited to 64 bits, so you can convert very long numbers too.
```

```admonish warning
The function returns an error if `Number` isn't a whole number in `From base` (for example `zz` in base 16), or if a base is outside `2` to `36`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
