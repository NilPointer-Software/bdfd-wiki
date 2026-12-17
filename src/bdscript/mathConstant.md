# $mathConstant
Returns the value of a math constant: pi (π), e, tau (τ) or phi (φ).

## Syntax
```
$mathConstant[Name;(Decimals)]
```

### Parameters
- `Name` `(Type: Enum || Flag: Required)`: The constant to return. Can be one of:
  - `pi`: π, the ratio of a circle's circumference to its diameter (`3.1415926536`).
  - `e`: Euler's number, the base of the natural logarithm (`2.7182818285`).
  - `tau`: τ, equal to 2π (`6.2831853072`).
  - `phi`: φ, the golden ratio (`1.6180339887`).
- `Decimals` `(Type: Integer || Flag: Vacantable)`: The number of decimal places to round to, from `0` to `15`. Defaults to `10`.

## Example
This example shows pi with as many decimal places as the user asks for:
```
$nomention
Pi to $message decimal places is $mathConstant[pi;$message].
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 5
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Pi to 5 decimal places is 3.14159.
```

```admonish info
Zeros at the end of the result are removed, so the result can have fewer decimal places than you asked for.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
