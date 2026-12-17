# $randomWeighted
Picks one item at random, where an item with a bigger weight is picked more often. Every call picks again, even when the same `$randomWeighted[]` appears more than once in a command.

## Syntax
```
$randomWeighted[<Item;Weight>;...]
```

### Parameters
- `Item` `(Type: String || Flag: Emptiable)`: The text that can be returned.
- `Weight` `(Type: Float | Integer || Flag: Required)`: How likely the item before it is to be picked, `0` or more.

Write the items and their weights as pairs: `Item;Weight;Item;Weight;...`.

## Example
This example opens a chest where a common sword is found most of the time and a legendary crown only rarely. The item changes on every run; the preview shows one real output:
```
$nomention
You opened a chest and found: **$randomWeighted[Common sword;70;Rare shield;25;Legendary crown;5]**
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
    You opened a chest and found: <b>Common sword</b>
```

```admonish info
Weights are relative, so they don't have to add up to `100`. An item is picked with a chance of its weight divided by the sum of all weights: in the example above, `Rare shield` is picked 25 times out of 100 on average. Weights can have decimals, like `2.5`.
```

```admonish warning
- An item with weight `0` is never picked.
- Every weight must be `0` or more, and at least one must be greater than `0`, otherwise the function returns an error.
```

```admonish tip
To pick from items that are all equally likely, use [`$randomText[]`](./randomText.md).
```
