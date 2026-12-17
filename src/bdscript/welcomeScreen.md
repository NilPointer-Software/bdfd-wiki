# $welcomeScreen
Returns a property of the current server's welcome screen: the screen Discord shows new members of a Community server, with a description and up to 5 recommended channels.

## Syntax
```
$welcomeScreen[Property;(Separator)]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: The property to return. One of:
    - `enabled`: `true` if the welcome screen is turned on, `false` otherwise.
    - `description`: the text shown at the top of the welcome screen.
    - `channelIDs`: the IDs of the recommended channels, in the order they are shown.
    - `channelDescriptions`: the description of each recommended channel.
    - `channelEmojis`: the emoji of each recommended channel. Channels without an emoji give an empty value.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between the values of the `channel...` properties. Defaults to `, `.

```admonish tip
The `channel...` properties list the channels in the same order, so the 2nd description and the 2nd emoji belong to the 2nd channel ID.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver` (only to read a welcome screen that is turned off)

## Example
```
$nomention
Welcome screen enabled: $welcomeScreen[enabled]
Channels: <#$welcomeScreen[channelIDs;>, <#]>
Descriptions: $welcomeScreen[channelDescriptions;, ]
Emojis: $welcomeScreen[channelEmojis; ]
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
    Welcome screen enabled: false
    Channels: <#general>, <#rules>
    Descriptions: General chat, Read the rules
    Emojis: 👋 📜
```

```admonish warning
- The welcome screen is a feature of Community servers. If Discord doesn't return a welcome screen for the server, the function returns an error. `enabled` always works and returns `false` in servers that can't use it.
- If the welcome screen is turned off, the bot needs the **Manage Server** permission to read it.
```

```admonish question title="What is this?"
To change the welcome screen, use [`$modifyWelcomeScreen[]`](./modifyWelcomeScreen.md).
```
