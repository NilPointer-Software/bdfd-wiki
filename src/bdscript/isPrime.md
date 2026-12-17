# $isPrime
Checks if a whole number is a prime number, which is a number greater than `1` that can only be divided by `1` and itself. Returns `true` or `false`.

## Syntax
```
$isPrime[Number]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The number to check.

## Example
```
$nomention
$if[$isPrime[$message]==true]
$message is a prime number.
$else
$message is not a prime number.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 7
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    7 is a prime number.
```

```admonish info
`0`, `1` and negative numbers are never prime, so they return `false`.
```

```admonish question title="What is this?"
How [`$if`](./if.md), [`$else`](./else.md), [`$endif`](./endif.md) and [`$message`](./message.md) work?
```
