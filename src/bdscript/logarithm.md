# $logarithm
Returns the logarithm of a number: the power you need to raise `Base` to in order to get `Number`. Without a `Base`, it returns the natural logarithm (base *e*).

## Syntax
```
$logarithm[Number;(Base)]
```

### Parameters
- `Number` `(Type: Integer | Float || Flag: Required)`: The number to get the logarithm of. Must be greater than `0`.
- `Base` `(Type: Integer | Float || Flag: Vacantable)`: The base of the logarithm. Must be greater than `0` and not `1`. Defaults to *e* (about `2.718`).

## Example
This example gives a level that goes up each time the user's XP doubles:
```
$nomention
You have $message XP, so you are level $floor[$logarithm[$message;2]].
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 5000
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You have 5000 XP, so you are level 12.
```

```admonish info
The result is rounded to 10 decimal places, so `$logarithm[1000;10]` returns `3` and `$logarithm[100]` returns `4.605170186`.
```

```admonish question title="What is this?"
How [`$floor`](./floor.md) and [`$message`](./message.md) work?
```
