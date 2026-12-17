# $tangent
Returns the tangent of an angle. The angle is in degrees unless you set `Unit` to `rad`.

## Syntax
```
$tangent[Angle;(Unit)]
```

### Parameters
- `Angle` `(Type: Integer | Float || Flag: Required)`: The angle to get the tangent of.
- `Unit` `(Type: Enum || Flag: Vacantable)`: The unit of `Angle`, `deg` (degrees) or `rad` (radians). Defaults to `deg`.

## Example
This example works out how tall a tree is from how far away you stand and the angle you look up at its top:
```
$nomention
$enableDecimals[true]
Standing $message[1] m away, you look up at the top of a tree at $message[2]°.
The tree is $round[$multi[$message[1];$tangent[$message[2]]];2] m tall.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 50 30
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Standing 50 m away, you look up at the top of a tree at 30°.
    The tree is 28.87 m tall.
```

```admonish warning
The tangent of `90°`, `270°` and every angle that differs from them by a multiple of `180°` (like `-90` or `450`) doesn't exist, so the function returns an error for them when `Unit` is `deg`.
```

```admonish info
The result is rounded to at most 10 decimal places. For example, `$tangent[45]` returns `1` and `$tangent[30]` returns `0.5773502692`.
```

```admonish tip
[`$multi`](./multi.md) rounds its result to a whole number unless [`$enableDecimals`](./enableDecimals.md) is turned on, so turn it on when you do math with the result.
```

```admonish question title="What is this?"
How [`$enableDecimals`](./enableDecimals.md), [`$round`](./round.md), [`$multi`](./multi.md) and [`$message`](./message.md) work?
```
