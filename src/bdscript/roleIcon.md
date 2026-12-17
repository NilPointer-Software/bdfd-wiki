# $roleIcon
Sets a role's icon, which Discord shows next to the names of members with that role. The icon can be an image URL, a custom emoji or a standard emoji. Leaving the icon empty removes it.

## Syntax
```
$roleIcon[Role ID;Image URL/Emoji]
```

### Parameters
- `Role ID` `(Type: Snowflake || Flag: Required)`: The role to change the icon of.
- `Image URL/Emoji` `(Type: String || Flag: Emptiable)`: The new icon. One of:
  - a link to a PNG, JPEG or WebP image,
  - a custom emoji (`<:name:ID>`), whose image is used as the icon,
  - a standard emoji (`⭐`).

  Leave it empty to remove the role's icon.

```admonish warning title="Limits"
- Role icons need server boost level 2. In servers below it, Discord refuses the change and the function returns an error that ends with `This server needs more boosts to perform this action`. Removing an icon works at any level.
- Images must be 256 KB or smaller.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageroles`

The bot's highest role must also be above the role it changes.

## Example
```
$nomention
$roleIcon[$message;⭐]
$roleName[$message] now has a star icon.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901212754346014
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Icon Test now has a star icon.
```

In a server below boost level 2, the same code returns this error instead:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901212754346014
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$roleIcon</code> at <code>2:21</code> returned an error: Failed to set the role icon! The server needs boost level 2 and the bot needs the Manage Roles permission above that role. Error: This server needs more boosts to perform this action
```

Using an image as the icon:

```
$nomention
$roleIcon[$message;https://cdn.discordapp.com/embed/avatars/0.png]
Icon set.
```

Removing the icon:

```
$nomention
$roleIcon[$message;]
Removed the icon of $roleName[$message].
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1582901212754346014
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Removed the icon of Icon Test.
```

```admonish tip
Use [`$roleData[]`](./roleData.md) with `icon` or `unicodeEmoji` to read a role's current icon.
```

```admonish question title="What is this?"
How [`$message`](./message.md) and [`$roleName[]`](./roleName.md) work?
```
