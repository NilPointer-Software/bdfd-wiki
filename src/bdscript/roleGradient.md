# $roleGradient
Gives a role gradient colors or Discord's holographic style. Without a secondary color, the role gets a solid color.

## Syntax
```
$roleGradient[Role ID;Primary color;(Secondary color;Holographic)]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`: The role to change the colors of.
- `Primary color` `(Type: Color || Flag: Emptiable)`: The color the gradient starts with, as a hex code (`#FF7A00`) or a color integer. It can only be left empty when `Holographic` is `yes`.
- `Secondary color` `(Type: Color || Flag: Vacantable)`: The color the gradient ends with. Leave it empty to give the role a solid `Primary color`.
- `Holographic` `(Type: Bool || Flag: Vacantable)`: `yes` gives the role Discord's holographic style and ignores the given colors. Defaults to `no`.

```admonish warning title="Server Boosts"
Gradient and holographic colors are a server perk: Discord only allows them in servers that have unlocked Enhanced Role Styles with 3 server boosts. In other servers, the function returns an error that ends with `Missing guild feature`. Setting a solid color (no `Secondary color`) works in every server.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageroles`

The bot's highest role must also be above the role it changes.

## Example
```
$nomention
$roleGradient[$message;#FF7A00;#7B2FF7]
$roleName[$message] now fades from orange to purple.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901064129192118
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Gradient Test now fades from orange to purple.
```

In a server without Enhanced Role Styles, the same code returns this error instead:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901064129192118
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$roleGradient</code> at <code>2:39</code> returned an error: Failed to set the role colors! The server needs the enhanced role colors feature and the bot needs the Manage Roles permission above that role. Error: Missing guild feature
```

Making a role holographic:

```
$nomention
$roleGradient[$message;;;yes]
$roleName[$message] is now holographic.
```

Going back to a solid color:

```
$nomention
$roleGradient[$message;#3498DB]
Colors: $roleData[$message;colors]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901064129192118
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Colors: 3498DB
```

```admonish tip
Use [`$roleData[]`](./roleData.md) with `colors`, `secondaryColor` or `isHolographic` to read a role's current colors.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$roleName[]`](./roleName.md) work?
```
