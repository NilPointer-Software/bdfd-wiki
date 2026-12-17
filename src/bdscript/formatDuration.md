# $formatDuration
Formats a number of seconds as a readable duration.

## Syntax
```
$formatDuration[Seconds;(Format)]
```

### Parameters
- `Seconds` `(Type: Integer || Flag: Required)`: The duration in seconds. Can't be negative.
- `Format` `(Type: Enum || Flag: Vacantable)`: How to write the duration. Defaults to `short`.

```admonish info title="Possible input"
Format value can either be:
- `short`: `1d 2h 3m 4s`. Units that are `0` are left out, and `0` seconds gives `0s`.
- `long`: `1 day, 2 hours, 3 minutes and 4 seconds`. Units that are `0` are left out, and `0` seconds gives `0 seconds`.
- `digital`: `26:03:04` (hours:minutes:seconds). Hours are not split into days, and durations under an hour are written as minutes:seconds, like `12:34`.
```

## Example
`93784` seconds is 1 day, 2 hours, 3 minutes and 4 seconds:
```
$nomention
Short: $formatDuration[93784]
Long: $formatDuration[93784;long]
Digital: $formatDuration[93784;digital]
Under an hour: $formatDuration[$message[1];digital]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 754
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Short: 1d 2h 3m 4s
    Long: 1 day, 2 hours, 3 minutes and 4 seconds
    Digital: 26:03:04
    Under an hour: 12:34
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```
