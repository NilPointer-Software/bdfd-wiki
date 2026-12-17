# $cosine
Returns the cosine of an angle. The angle is in degrees unless you set `Unit` to `rad`.

## Syntax
```
$cosine[Angle;(Unit)]
```

### Parameters
- `Angle` `(Type: Float | Integer || Flag: Required)`: The angle to get the cosine of.
- `Unit` `(Type: Enum || Flag: Vacantable)`: The unit of `Angle`, `deg` (degrees) or `rad` (radians). Defaults to `deg`.

## Example
This example works out how far from a wall a ladder stands from its length and the angle it leans at:
```
$nomention
$enableDecimals[true]
A $message[1] m ladder leaning at $message[2]° stands $round[$multi[$message[1];$cosine[$message[2]]];2] m away from the wall.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 5 70
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    A 5 m ladder leaning at 70° stands 1.71 m away from the wall.
```

```admonish info
The result is rounded to at most 10 decimal places, so angles like `90` return exactly `0`. For example, `$cosine[60]` returns `0.5`.
```

```admonish tip
[`$multi`](./multi.md) rounds its result to a whole number unless [`$enableDecimals`](./enableDecimals.md) is turned on, so turn it on when you do math with the result.
```

```admonish question title="What is this?"
How [`$enableDecimals`](./enableDecimals.md), [`$round`](./round.md), [`$multi`](./multi.md) and [`$message`](./message.md) work?
```
