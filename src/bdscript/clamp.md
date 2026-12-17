# $clamp
Limits a number to a range: returns `Min` if the number is lower than `Min`, `Max` if it's higher than `Max`, and the number itself otherwise.

## Syntax
```
$clamp[Number;Min;Max]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The number to limit.
- `Min` `(Type: Integer | Float || Flag: Required)`: The lowest value to return.
- `Max` `(Type: Integer | Float || Flag: Required)`: The highest value to return.

## Example
This example keeps a volume the user gives between `0` and `100`:
```
$nomention
Volume set to $clamp[$message;0;100]%
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 150
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Volume set to 100%
```

```admonish warning
`Min` can't be greater than `Max`, otherwise the function returns an error.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
