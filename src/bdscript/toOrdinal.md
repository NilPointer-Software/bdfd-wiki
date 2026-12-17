# $toOrdinal
Adds an English ordinal suffix to a whole number: `1st`, `2nd`, `3rd`, `4th` and so on. Numbers ending in `11`, `12` or `13` get `th` (`11th`, `112th`).

## Syntax
```
$toOrdinal[Number]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The number to add the suffix to. Negative numbers keep their minus sign, for example `-1st`.

## Example
```
$nomention
$toOrdinal[1], $toOrdinal[2], $toOrdinal[3], $toOrdinal[4]
$toOrdinal[11], $toOrdinal[12], $toOrdinal[13]
$toOrdinal[21], $toOrdinal[102], $toOrdinal[111]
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
    1st, 2nd, 3rd, 4th
    11th, 12th, 13th
    21st, 102nd, 111th
```

```admonish warning
Only whole numbers are accepted. A decimal number such as `2.5` returns an error.
```
