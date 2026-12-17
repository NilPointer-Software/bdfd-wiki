# $randomInt
Returns a random whole number from `Min` to `Max`, both included. Every call picks a new number, even when the same `$randomInt[]` appears more than once in a command.

## Syntax
```
$randomInt[Min;Max]
```

### Parameters
- `Min` `(Type: Integer || Flag: Required)`: The lowest number that can be returned.
- `Max` `(Type: Integer || Flag: Required)`: The highest number that can be returned.

## Example
This example rolls two dice. The numbers change on every run; the preview shows one real output:
```
$nomention
🎲 You rolled $randomInt[1;6] and $randomInt[1;6]!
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
    🎲 You rolled 1 and 3!
```

```admonish info title="Differences from $random[]"
- `Max` can be returned: `$randomInt[1;6]` returns `1`, `2`, `3`, `4`, `5` or `6`, while [`$random[1;6]`](./randomComplex.md) never returns `6`.
- Each `$randomInt[]` picks again. In **[BDScript 2](../guides/general/bds2/aboutBDScript2.md)**, identical `$random[]` calls in one command return the same number unless you wrap them in [`$optOff[]`](./optOff.md).
- It always returns a whole number, even with [`$enableDecimals[yes]`](./enableDecimals.md).
```

```admonish warning
`Min` can't be greater than `Max`, otherwise the function returns an error. When both are equal, that number is returned. Negative numbers work too.
```
