# $abbreviateNumber
Shortens a number with a `K` (thousand), `M` (million), `B` (billion) or `T` (trillion) suffix, so `1500` becomes `1.5K`.

## Syntax
```
$abbreviateNumber[Number;(Decimals)]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The number to shorten.
- `Decimals` `(Type: Integer || Flag: Vacantable)`: How many decimal places to keep, from `0` to `10`. Defaults to `1`.

## Example
```
$nomention
$abbreviateNumber[1500]
$abbreviateNumber[2536000;2]
$abbreviateNumber[1999;0]
$abbreviateNumber[-45678]
$abbreviateNumber[950]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    1.5K
    2.53M
    1K
    -45.6K
    950
```

```admonish warning title="Cut, Not Rounded"
Extra decimals are cut off, not rounded: `$abbreviateNumber[1999;0]` returns `1K`, not `2K`, and `$abbreviateNumber[2536000;2]` returns `2.53M`, not `2.54M`. Trailing zeros are removed, so `$abbreviateNumber[1000]` returns `1K`.
```

```admonish info
Numbers below `1000` keep no suffix. `T` is the largest suffix, so larger numbers keep counting in trillions: `$abbreviateNumber[1000000000000000]` returns `1000T`.
```
