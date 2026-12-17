# $sine
Returns the sine of an angle. The angle is in degrees unless you set `Unit` to `rad`.

## Syntax
```
$sine[Angle;(Unit)]
```

### Parameters
- `Angle` `(Type: Integer | Float || Flag: Required)`: The angle to get the sine of.
- `Unit` `(Type: Enum || Flag: Vacantable)`: The unit of `Angle`, `deg` (degrees) or `rad` (radians). Defaults to `deg`.

## Example
This example works out how high a ladder reaches up a wall from its length and the angle it leans at:
```
$nomention
$enableDecimals[true]
A $message[1] m ladder leaning at $message[2]° reaches $round[$multi[$message[1];$sine[$message[2]]];2] m up the wall.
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
    A 5 m ladder leaning at 70° reaches 4.7 m up the wall.
```

```admonish info
The result is rounded to at most 10 decimal places, so angles like `180` return exactly `0`. For example, `$sine[30]` returns `0.5` and `$sine[1.5707963268;rad]` returns `1`.
```

```admonish tip
[`$multi`](./multi.md) rounds its result to a whole number unless [`$enableDecimals`](./enableDecimals.md) is turned on, so turn it on when you do math with the result.
```

```admonish question title="What is this?"
How [`$enableDecimals`](./enableDecimals.md), [`$round`](./round.md), [`$multi`](./multi.md) and [`$message`](./message.md) work?
```
