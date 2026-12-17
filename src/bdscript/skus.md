# $skus
Returns a list of your bot's SKUs. SKUs are the products your bot sells through Discord's monetization (premium apps): subscriptions and one-time purchases you create in the [Discord Developer Portal](https://discord.com/developers/applications), on your application's **Monetization** pages.

## Syntax
```
$skus[Separator;(Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Emptiable)`: Will be used to separate each SKU. If left empty, `, ` (a comma and a space) is used.
- `Property` `(Type: Enum || Flag: Optional)`: Which value to return for each SKU. Defaults to `id`.

#### Properties
| Property | Returns |
|---|---|
| `id` | The ID of the SKU, used by [`$hasEntitlement[]`](./hasEntitlement.md) and premium buttons. |
| `name` | The name of the SKU. |
| `type` | The type of the SKU: `durable`, `consumable`, `subscription` or `subscriptionGroup`. |
| `slug` | The URL-friendly name Discord generates from the SKU name. |

```admonish info title="SKU types"
- `durable`: a one-time purchase the user keeps forever.
- `consumable`: a one-time purchase that can be used up with [`$consumeEntitlement[]`](./consumeEntitlement.md) and bought again.
- `subscription`: a recurring subscription, for a user or a whole server.
- `subscriptionGroup`: Discord creates one of these automatically for every subscription. You won't need it: use the ID of the `subscription` SKU instead.
```

## Example
```
$nomention
$if[$skus[]==]
This bot doesn't sell anything yet.
$else
Shop: $skus[, ;name]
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
    This bot doesn't sell anything yet.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

```admonish note
The function returns nothing if your bot has no SKUs. To sell SKUs, your application has to be eligible for monetization and have it turned on in the Developer Portal, see [Discord's monetization docs](https://discord.com/developers/docs/monetization/overview).
```

```admonish tip
Users buy an SKU in their Discord client, from your bot's profile or the App Directory. You can also send a premium button that opens the purchase page: [`$addButtonCV2[]`](../guides/general/interactions/buttons/aboutButtons.md) with the `premium` style, the SKU ID in place of the button ID, and an empty label and emoji. Put it in an action row or section like any other button. Discord only accepts SKUs that are published.
```
