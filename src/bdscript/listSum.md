# $listSum
Adds up the numbers in a text list, such as `4.99, 10, 2.50` or a list stored in a variable. Spaces around each item are ignored, and empty items are skipped.

## Syntax
```
$listSum[Text;(Separator)]
```

### Parameters
- `Text` `(Type: String || Flag: Emptiable)`: The list of numbers. An empty list adds up to `0`.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the items. Defaults to `,` when left empty.

## Example
This example adds up the prices given after the command, then a list separated by spaces:
```
$nomention
Total: $listSum[$message]
Points: $listSum[3 4  5; ]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 4.99, 10, , 2.50
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Total: 17.49
    Points: 12
```

```admonish warning
Every item that isn't empty must be a number. Otherwise the function returns an error naming the item, for example `Item 2 ('two') isn't a number`.
```

```admonish tip
To pull the numbers out of text that also contains words, combine it with [`$findNumbers`](./findNumbers.md): `$listSum[$findNumbers[$message]]`.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```
