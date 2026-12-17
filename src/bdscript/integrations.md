# $integrations
Returns the IDs of the current server's integrations, separated by `, `. Integrations are the bots and connected services (Twitch, YouTube, server subscriptions) added to the server, listed in **Server Settings > Integrations**.

## Syntax
```
$integrations
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
Integrations: $integrations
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
    Integrations: 1219769226496184480, 740677276709945506, 740686034752241861, 1578060828270395453
```

```admonish info
Each bot in the server has its own integration, so the list includes your bot too. An integration's ID is not the bot's user ID: use the ID returned here with [`$deleteIntegration[]`](./deleteIntegration.md).
To choose the separator or get other data (names, types, the bots' user IDs, ...), use [`$integrations[]`](./integrationsComplex.md).
```

## Related Functions
- [`$integrations[]`](./integrationsComplex.md)
- [`$deleteIntegration[]`](./deleteIntegration.md)
