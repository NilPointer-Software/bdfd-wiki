# $interactionData
Returns information about the interaction that started the command, such as its type, where it was used and the user's language.

## Syntax
```
$interactionData[Property]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: What to return. Check [this section](#properties) for the list.

```admonish warning title="Only in Interactions"
This function only works in [slash commands](../guides/general/interactions/slashCommands/aboutSlashCommands.md) and in [`$onInteraction`](../callbacks/onInteraction.md) and [`$onInteraction[]`](../callbacks/onInteractionComplex.md) commands. Anywhere else, it fails with:

`` ❌ Function `$interactionData` at `2:22` returned an error: This function can only be used in slash commands or inside the `$onInteraction` callback ``
```

## Properties
| Property | Returns |
|----------|---------|
| `id` | The ID of the interaction. |
| `applicationID` | The ID of the bot's application. |
| `type` | The kind of interaction: `applicationCommand` (slash or context menu command), `messageComponent` (button or select menu), `autocomplete` or `modalSubmit`. |
| `commandType` | For commands, the kind of command: `slash`, `user` (user context menu) or `message` (message context menu). Empty for buttons, select menus and modals. |
| `locale` | The language the user set in Discord, for example `en-US`. |
| `guildLocale` | The server's preferred language. Empty outside servers. |
| `appPermissions` | The bot's permissions in the channel, as a permission number. |
| `context` | Where the interaction happened: `server`, `botDM` (a DM with the bot) or `privateChannel` (another DM or group DM). |
| `installType` | How the bot is installed where it was used: `server`, `user` or `both`. |
| `targetID` | For context menu commands, the ID of the user or message it was used on. Empty otherwise. |

## Example
Code of a slash command called `example`:
```
$nomention
$ephemeral
Interaction type: $interactionData[type]
Command type: $interactionData[commandType]
Used in: $interactionData[context]
Your language: $interactionData[locale]
```

```discord yaml
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  ephemeral: true
  command:
    user_id: 390515191819010058
    author: Kuba
    color: "#E67E22"
    command: /example
  content: |
    Interaction type: applicationCommand
    Command type: slash
    Used in: server
    Your language: en-US
```

```admonish question title="What is this?"
How [`$ephemeral`](./ephemeral.md) works?
```

## Related Functions
- [`$followUp[]`](./followUp.md)
- [`$responseMode[]`](./responseMode.md)
