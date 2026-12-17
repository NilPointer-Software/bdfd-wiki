# $progressBar
Draws a text progress bar showing how far `Current` is out of `Max`, for example `▰▰▰▰▰▰▰▱▱▱` for 70 out of 100.

## Syntax
```
$progressBar[Current;Max;(Length;Filled;Empty)]
```

### Parameters
- `Current` `(Type: Integer | Float || Flag: Required)`: The progress made so far. Values below `0` show an empty bar and values above `Max` show a full bar.
- `Max` `(Type: Integer | Float || Flag: Required)`: The value of a full bar. Must be greater than `0`.
- `Length` `(Type: Integer || Flag: Vacantable)`: The number of symbols in the bar, from `1` to `100`. Defaults to `10` when left empty.
- `Filled` `(Type: String || Flag: Vacantable)`: The symbol for the filled part. Defaults to `▰` when left empty.
- `Empty` `(Type: String || Flag: Vacantable)`: The symbol for the empty part. Defaults to `▱` when left empty.

## Example
This example shows the XP given after the command as a bar, then a 5-symbol quest bar with emojis:
```
$nomention
XP: $progressBar[$message[1];$message[2]] $message[1]/$message[2]
Quest: $progressBar[3;5;5;🟩;⬜]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 70 100
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    XP: ▰▰▰▰▰▰▰▱▱▱ 70/100
    Quest: 🟩🟩🟩⬜⬜
```

```admonish info
The number of filled symbols is rounded to the nearest whole symbol. `Filled` and `Empty` can be at most 50 characters long each.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
