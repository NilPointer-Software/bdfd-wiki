# $consumeEntitlement
Marks a user's entitlement for a consumable SKU as used. Consumable SKUs are one-time purchases that can be bought again, like an in-game potion or a pack of coins: once your bot has given the user what they paid for, consume the entitlement so they can buy the SKU again.

## Syntax
```
$consumeEntitlement[Entitlement ID]
```

### Parameters
- `Entitlement ID` `(Type: Snowflake || Flag: Required)`: The ID of the entitlement to consume. This is the entitlement's own ID, not the SKU ID: get it with [`$userEntitlements[]`](./userEntitlements.md) and the `id` property.

```admonish warning
Consuming can't be undone. After it, [`$hasEntitlement[]`](./hasEntitlement.md) returns "false" for that purchase and [`$userEntitlements[]`](./userEntitlements.md) no longer lists it, so give the user their reward (for example, with [`$setUserVar[]`](./setUserVar.md)) before or right after consuming it.
```

## Example
```
$nomention
$consumeEntitlement[$message[1]]
Potion used! You can buy another one.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1290000000000000001
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Potion used! You can buy another one.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

~~~admonish fail title="It's important!"
Only entitlements for your own bot's consumable SKUs can be consumed. Durable purchases, subscriptions and IDs that don't belong to an entitlement return an error, like this one for a made-up ID:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1234567890123456789
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$consumeEntitlement</code> at <code>2:32</code> returned an error: Failed to consume the entitlement (only consumable SKUs can be consumed): HTTP 404 Not Found, {"message": "Unknown Entitlement", "code": 10029}
```
~~~
