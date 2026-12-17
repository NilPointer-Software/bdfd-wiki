# $userData
Returns one property of a Discord user's profile, such as their display name, the server tag they show or their nameplate. The user doesn't have to be in the current server.

## Syntax
```
$userData[User ID;Property]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: The user to read. Leave it empty to use the author of the command.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. See the tables below.

> [How do I find user IDs? (click-me)](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID-)

### Properties
Property names aren't case-sensitive. Properties that aren't set return nothing, and image properties return a link to the image.

**General**

| Property | Returns |
| --- | --- |
| `globalName` | The user's display name. Empty if they haven't set one. |
| `isBot` | `true` if the user is a bot, otherwise `false`. |
| `isSystem` | `true` if the user is an official Discord system account, otherwise `false`. |
| `publicFlags` | The user's [public flags](https://discord.com/developers/docs/resources/user#user-object-user-flags) (the badges on their profile) as one number. |

**Server tag** (empty when the user doesn't show a server tag)

| Property | Returns |
| --- | --- |
| `serverTag` | The text of the server tag shown next to the user's name. |
| `serverTagGuildID` | The ID of the server the tag belongs to. |
| `serverTagBadge` | A link to the tag's badge image. |

**Collectibles**

| Property | Returns |
| --- | --- |
| `avatarDecoration` | A link to the user's avatar decoration. |
| `avatarDecorationSKU` | The ID of the avatar decoration's item in the Discord shop. |
| `nameplate` | A link to the user's nameplate image. |
| `nameplateSKU` | The ID of the nameplate's item in the Discord shop. |
| `nameplateLabel` | The name of the nameplate. |
| `nameplatePalette` | The name of the nameplate's background color. |

```admonish note
If the user ID doesn't belong to any Discord user, the function returns the error `Could not find that user`.
```

## Example
```
$nomention
Owner's display name: $userData[$serverData[;ownerID];globalName]
Bot: $userData[$serverData[;ownerID];isBot]
Public flags: $userData[$serverData[;ownerID];publicFlags]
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
    Owner's display name: Kuba
    Bot: false
    Public flags: 0
```

Checking whether the author shows a server tag:

```
$nomention
$if[$userData[;serverTag]==]
$username isn't showing a server tag.
$else
$username wears the $userData[;serverTag] tag.
$thumbnail[$userData[;serverTagBadge]]
$endif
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
    rainbow_key isn't showing a server tag.
```

```admonish question title="What is this?"
How [`$serverData[]`](./serverData.md), [`$username`](./username.md), [`$thumbnail[]`](./thumbnail.md) and [`$if`](./if.md) work?
```

```admonish tip
For the badges as names instead of a number, use [`$userBadges[]`](./userBadges.md). For a member's server nickname, avatar and other server-specific details, use [`$memberData[]`](./memberData.md).
```
