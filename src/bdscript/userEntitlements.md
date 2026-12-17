# $userEntitlements
Returns a list of a user's active entitlements. An entitlement is what Discord gives a user when they buy one of your bot's SKUs; it stays active until it expires, is deleted (refunded) or is consumed with [`$consumeEntitlement[]`](./consumeEntitlement.md).

## Syntax
```
$userEntitlements[User ID;(Separator;Property)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: The user whose entitlements to list. If left empty, the author of the command is used.
- `Separator` `(Type: String || Flag: Vacantable)`: Will be used to separate each entitlement. Defaults to `, ` (a comma and a space).
- `Property` `(Type: Enum || Flag: Optional)`: Which value to return for each entitlement. Defaults to `id`.

#### Properties
| Property | Returns |
|---|---|
| `id` | The ID of the entitlement, used by [`$consumeEntitlement[]`](./consumeEntitlement.md). |
| `skuID` | The ID of the SKU the user bought. See [`$skus[]`](./skus.md). |

## Example
```
$nomention
$if[$userEntitlements[]==]
You haven't bought anything yet.
$else
You own these SKUs: $userEntitlements[;, ;skuID]
$endif
```

``` discord yaml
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
    You haven't bought anything yet.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

```admonish note
- The function returns at most 100 entitlements.
- Only entitlements given to the user are listed. To check whether the current server owns an SKU (a server subscription), use [`$hasEntitlement[]`](./hasEntitlement.md).
```
