# $deleteIntegration
Removes an integration from the current server, the same as **Remove** in **Server Settings > Integrations**. Removing a bot's integration kicks that bot from the server.

## Syntax
```
$deleteIntegration[Integration ID]
```

### Parameters
- `Integration ID` `(Type: Snowflake || Flag: Required)`: The ID of the integration to remove. Get it with [`$integrations`](./integrations.md). It is not the same as a bot's user ID.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
$deleteIntegration[$message]
The integration was removed.
```

When the ID isn't one of the server's integrations, the function returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 123456789012345678
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$deleteIntegration</code> at <code>2:28</code> returned an error: Could not delete the integration! Make sure the bot has the Manage Server permission. Error: <code>HTTP 404 Not Found, {"message": "Unknown Integration", "code": 10005}</code>
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

```admonish warning
Removing an integration can't be undone from your bot. A removed bot has to be invited again, and a removed Twitch or YouTube integration has to be connected again in the server settings.
Removing your own bot's integration kicks your bot from the server.
```

```admonish tip
Use [`$integrations[;name]`](./integrationsComplex.md) next to [`$integrations`](./integrations.md) to find which ID belongs to which bot or service.
```

## Related Functions
- [`$integrations`](./integrations.md)
- [`$integrations[]`](./integrationsComplex.md)
