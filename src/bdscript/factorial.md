# $factorial
Returns the factorial of a whole number (written `n!`): the product of every whole number from `1` to `n`. For example, `5!` is `1 × 2 × 3 × 4 × 5 = 120`.

## Syntax
```
$factorial[Number]
```

### Parameters
- `Number` `(Type: Integer || Flag: Required)`: The number to get the factorial of, from `0` to `500`.

## Example
```
$nomention
$message! = $factorial[$message]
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
    5! = 120
```

```admonish info
`$factorial[0]` returns `1`. Numbers below `0` or above `500` return an error.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
