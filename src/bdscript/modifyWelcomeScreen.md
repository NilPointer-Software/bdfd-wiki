# $modifyWelcomeScreen
Changes the current server's welcome screen: turns it on or off, changes its description, or replaces its recommended channels. The welcome screen is the screen Discord shows new members of a Community server.

## Syntax
```
$modifyWelcomeScreen[Enabled;Description;(Channel ID;Channel description;Emoji;...)]
```

### Parameters
- `Enabled` `(Type: Bool || Flag: Emptiable)`: Whether the welcome screen is turned on. Leave it empty to keep the current state.
- `Description` `(Type: String || Flag: Emptiable)`: The text shown at the top of the welcome screen. Leave it empty to keep the current one, or use `!clear` to remove it.
- `Channel ID;Channel description;Emoji` `(Type: String || Flag: Vacantable)`: A recommended channel, its description and its emoji. Repeat these three arguments for each channel, up to 5 channels. The description and the emoji can be empty, but the arguments must still be there. The emoji can be a default emoji or a custom emoji of the server.

```admonish warning
Giving channels replaces the whole list. Channels you don't list are removed from the welcome screen. Leave out the channel arguments to keep the current channels.
```

```admonish note
The welcome screen only works in Community servers, so the examples below only work there.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
$modifyWelcomeScreen[;Welcome! Start here.;$mentionedChannels[1];Say hi to everyone;👋;$mentionedChannels[2];Read before posting;📜]
New members now see: $welcomeScreen[channelDescriptions;, ]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#general> <#rules>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    New members now see: Say hi to everyone, Read before posting
```

```admonish question title="What is this?"
How [`$mentionedChannels[]`](./mentionedChannels.md) and [`$welcomeScreen[]`](./welcomeScreen.md) work?
```

### Turning the Welcome Screen On
Leave the description empty to keep it as it is.
```
$nomention
$modifyWelcomeScreen[true;]
The welcome screen is now turned on.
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
    The welcome screen is now turned on.
```

```admonish warning
- The welcome screen only works in Community servers. In other servers, Discord rejects the change and the function returns an error with `Missing Access`.
- At least one setting must be given. `$modifyWelcomeScreen[;]` returns an error.
- Each channel needs all three arguments. A channel ID that isn't valid, an emoji that isn't valid, or more than 5 channels returns an error, and nothing is changed.
```
