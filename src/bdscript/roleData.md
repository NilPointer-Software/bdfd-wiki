# $roleData
Returns a property of a role in the current server, such as its colors, its icon or the app it belongs to.

## Syntax
```
$roleData[Role ID;Property]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`: The role to get the property of.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. Check below for the list of properties.

### Properties
| Property | Returns |
| --- | --- |
| `primaryColor` | The role's main color as a hex code, without `#`. `0` when the role has no color. |
| `secondaryColor` | The second color of a gradient role. Empty when the role has a solid color. |
| `tertiaryColor` | The third color, used by holographic roles. Empty otherwise. |
| `colors` | All of the role's colors, separated by commas (one color for a solid role, two for a gradient, three for a holographic role). `0` when the role has no color. |
| `isHolographic` | `true` if the role uses Discord's holographic style, otherwise `false`. |
| `icon` | The URL of the role's icon image. Empty when the role has no image icon. |
| `unicodeEmoji` | The standard emoji used as the role's icon. Empty when it has none. |
| `managed` | `true` if the role is managed by an integration (an app's role, the server booster role, a Twitch or YouTube integration, ...), otherwise `false`. |
| `botID` | The ID of the app the role belongs to. Empty for other roles. |
| `integrationID` | The ID of the integration the role belongs to. Empty for other roles. |
| `isBoosterRole` | `true` if this is the server's booster role, otherwise `false`. |
| `subscriptionListingID` | The ID of the server subscription listing the role belongs to. Empty for other roles. |
| `isPurchasable` | `true` if the role can be purchased, otherwise `false`. |
| `isLinkedRole` | `true` if the role is a linked role, otherwise `false`. |
| `flags` | The role's flags as a number. |
| `inOnboardingPrompt` | `true` if the role can be picked in a server onboarding prompt, otherwise `false`. |

```admonish info
Gradient and holographic colors are set with [`$roleGradient[]`](./roleGradient.md), the icon with [`$roleIcon[]`](./roleIcon.md).
```

## Example
```
$nomention
Primary color: #$roleData[$message;primaryColor]
All colors: $roleData[$message;colors]
Holographic: $roleData[$message;isHolographic]
Managed: $roleData[$message;managed]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582900907190911126
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Primary color: #E67E22
    All colors: E67E22
    Holographic: false
    Managed: false
```

Checking whether a role belongs to an app:

```
$nomention
$if[$roleData[$message;botID]!=]
$roleName[$message] belongs to the app $username[$roleData[$message;botID]].
$else
$roleName[$message] doesn't belong to an app.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1578060828270395456
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    BDFD Support belongs to the app BDFD Support.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582905012345678901
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Plain Role doesn't belong to an app.
```

```admonish note
Use `botID` rather than `managed` to find app roles: the server booster role and integration roles are managed too, but have no app.
```

```admonish question title="What is this?"
How [`$message`](./message.md), [`$roleName[]`](./roleName.md), [`$username[]`](./usernameComplex.md) and [`$if`](./if.md) work?
```
