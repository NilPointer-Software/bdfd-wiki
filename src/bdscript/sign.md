# $sign
Returns the sign of a number: `-1` if it's negative, `0` if it's zero and `1` if it's positive.

## Syntax
```
$sign[Number]
```

### Parameters
- `Number` `(Type: Float | Integer || Flag: Required)`: The number to get the sign of.

## Example
This example shows a different message depending on whether a balance is negative, empty or positive:
```
$nomention
$if[$sign[$message]==-1]
You owe $abs[$message] coins.
$elseif[$sign[$message]==0]
Your balance is empty.
$else
You have $message coins.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example -250
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You owe 250 coins.
```

```admonish question title="What is this?"
How [`$if`](./if.md), [`$elseif`](./elseif.md), [`$else`](./else.md), [`$endif`](./endif.md), [`$abs`](./abs.md) and [`$message`](./message.md) work?
```
