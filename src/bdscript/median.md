# $median
Returns the median of the provided numbers: the middle value once they're sorted from lowest to highest. With an even count of numbers, it returns the average of the two middle values.

## Syntax
```
$median[Number;...]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The numbers to get the median of, in any order. Separate multiple numbers using `;`.

## Example
```
$nomention
Median of 7, 1, 3: $median[7;1;3]
Median of 4, 1, 3, 10: $median[4;1;3;10]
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
    Median of 7, 1, 3: 3
    Median of 4, 1, 3, 10: 3.5
```

```admonish tip
To get the arithmetic mean instead, use [`$average`](./average.md).
```
