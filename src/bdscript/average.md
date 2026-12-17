# $average
Returns the arithmetic mean of the provided numbers: their sum divided by how many there are.

## Syntax
```
$average[Number;...]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The numbers to average. Separate multiple numbers using `;`.

## Example
```
$nomention
Average score: $average[10;20;45]
Average of 1, 1 and 2: $average[1;1;2]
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
    Average score: 25
    Average of 1, 1 and 2: 1.3333333333
```

```admonish info
The result is rounded to at most 10 decimal places, and trailing zeros are removed.
```

```admonish tip
To get the middle value instead, which isn't pulled up or down by a single very large or very small number, use [`$median`](./median.md).
```
