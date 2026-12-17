# $hasEntitlement
Returns whether a user owns one of your bot's SKUs. An entitlement is what Discord gives a user when they buy an SKU, so you can use this function to unlock paid features of your bot.

```admonish info
"true" means the user has an active entitlement for the SKU, "false" means they don't. An entitlement stops being active when it expires (a subscription that ran out), is deleted (refunded) or is consumed with [`$consumeEntitlement[]`](./consumeEntitlement.md).
```

## Syntax
```
$hasEntitlement[SKU ID;(User ID)]
```

### Parameters
- `SKU ID` `(Type: Snowflake || Flag: Required)`: The ID of the SKU to check. Use [`$skus[]`](./skus.md) or the Developer Portal to find it.
- `User ID` `(Type: Snowflake || Flag: Vacantable)`: The user to check. Defaults to the author of the command.

```admonish note title="Server subscriptions"
When the command is run in a server, the function also returns "true" if the server itself owns the SKU (for example, a server subscription bought by one of its members), whichever user you check.
```

## Example
```
$nomention
$if[$hasEntitlement[1234567890123456789]==true]
Thanks for supporting the bot! Here is your bonus.
$else
You don't own this item yet.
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
    You don't own this item yet.
```

```admonish question title="What is this?"
How [`$if[]`](./if.md), [`$else`](./else.md) and [`$endif`](./endif.md) work?
```

```admonish tip
- To let the user buy the SKU right away, send a premium button: [`$addButtonCV2[]`](../guides/general/interactions/buttons/aboutButtons.md) with the `premium` style, the SKU ID in place of the button ID, and an empty label and emoji. Put it in an action row or section like any other button. Discord only accepts SKUs that are published.
- Use [`$userEntitlements[]`](./userEntitlements.md) to list everything a user owns.
```
