# $integrations[]
Returns one property of every integration in the current server. Integrations are the bots and connected services (Twitch, YouTube, server subscriptions) added to the server, listed in **Server Settings > Integrations**.

## Syntax
```
$integrations[(Separator;Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the integrations. Defaults to `, ` (a comma and a space). Spaces and new lines are kept.
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return for each integration. Defaults to `id`.
  - `id`: the integration's ID, which [`$deleteIntegration[]`](./deleteIntegration.md) takes.
  - `name`: the integration's name, such as a bot's name.
  - `type`: the integration's type: `discord` (a bot or app), `twitch`, `youtube` or `guild_subscription`.
  - `enabled`: `true` or `false`.
  - `accountID`: the ID of the connected account. For a bot, it is the bot's user ID.
  - `applicationID`: for a bot, the ID of its application. Empty for other integrations.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
Connected to this server:
- $integrations[
- ;name]
Types: $integrations[ | ;type]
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
    Connected to this server:
    - Donate Bot
    - Minecraft Server Status
    - BDFD Support
    - Ticket Bot
    Types: discord | discord | discord | discord
```

```admonish tip
Every property lists the integrations in the same order, and empty values (such as `applicationID` of a Twitch integration) keep their place. So the 3rd value of `$integrations[;name]` and the 3rd value of `$integrations[;id]` belong to the same integration, which you can use with [`$textSplit[]`](./textSplit.md) and [`$splitText[]`](./splitText.md).
```

## Related Functions
- [`$integrations`](./integrations.md)
- [`$deleteIntegration[]`](./deleteIntegration.md)
