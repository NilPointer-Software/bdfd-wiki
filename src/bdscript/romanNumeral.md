# $romanNumeral
Writes a whole number in Roman numerals, for example `2026` becomes `MMXXVI`.

## Syntax
```
$romanNumeral[Number]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The number to write, from `1` to `3999`.

## Example
This example numbers a chapter the way books do:
```
$nomention
Chapter $romanNumeral[$message]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 2026
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Chapter MMXXVI
```

```admonish warning
Roman numerals have no zero, negative numbers or symbols above `M`, so a number outside `1`-`3999` returns an error.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
