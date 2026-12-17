# $modifyOnboarding
Turns the current server's onboarding on or off, changes its mode, or replaces its default channels. Onboarding is what Discord shows new members of a Community server when they join. The questions stay as they are.

## Syntax
```
$modifyOnboarding[Enabled;(Mode;Default channel ID;...)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Emptiable)`: Whether onboarding is turned on. Leave it empty to keep the current state.
- `Mode` `(Type: Enum || Flag: Vacantable)`: `default` or `advanced`. In `default` mode, only the default channels count towards Discord's requirements. In `advanced` mode, the channels given by the questions count too. Leave it empty to keep the current mode.
- `Default channel ID` `(Type: Snowflake || Flag: Optional)`: A channel every new member sees. Use semicolons `;` to give more channels. Giving channels replaces the whole list; leave them out to keep the current channels.

```admonish warning title="Discord's Requirements"
Discord only lets you turn onboarding on in a Community server that meets its requirements: at least 7 default channels, at least 5 of them where everyone can send messages. Otherwise the function returns an error with `Cannot enable onboarding, requirements are not met`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`
- `manageroles`

## Example
```
$nomention
$modifyOnboarding[;advanced]
Onboarding now uses the advanced mode.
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
    Onboarding now uses the advanced mode.
```

### Turning Onboarding On
Give the default channels together with `true`. This example takes the 7 channels from the mentions in the message.
```
$nomention
$modifyOnboarding[true;default;$mentionedChannels[1];$mentionedChannels[2];$mentionedChannels[3];$mentionedChannels[4];$mentionedChannels[5];$mentionedChannels[6];$mentionedChannels[7]]
Onboarding is on.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#general> <#rules> <#announcements> <#memes> <#media> <#gaming> <#off-topic>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Onboarding is on.
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) works?
```

```admonish warning
- At least one setting must be given. `$modifyOnboarding[]` returns an error.
- Channel arguments must be channel IDs. A mention like `<#123>` returns an error.
```

```admonish question title="What is this?"
To read the current onboarding, use [`$onboarding[]`](./onboarding.md).
```
