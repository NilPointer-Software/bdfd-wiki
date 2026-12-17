# $memberData
Returns one property of a member of the current server, such as when they joined, their nickname or until when they are timed out.

## Syntax
```
$memberData[User ID;Property]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Emptiable)`: The member to read. Leave it empty to use the author of the command.
- `Property` `(Type: Enum || Flag: Required)`: The property to return. See the table below.

> [How do I find user IDs? (click-me)](https://support.discord.com/hc/en-us/articles/206346498-Where-can-I-find-my-User-Server-Message-ID-)

### Properties
Property names aren't case-sensitive. Properties that aren't set return nothing. Timestamps are Unix timestamps in seconds, which you can show with `<t:timestamp:R>`.

| Property | Returns |
| --- | --- |
| `joinedAt` | When the member joined the server. |
| `boostingSince` | When the member started boosting the server. Empty if they aren't boosting it. |
| `timeoutUntil` | When the member's timeout ends. Empty if they aren't timed out. |
| `nickname` | The member's nickname in this server. Empty if they have none. |
| `avatar` | A link to the member's server avatar. Empty if they use their normal avatar. |
| `banner` | A link to the member's server banner. Empty if they have none. |
| `pending` | `true` if the member hasn't accepted the server's rules screening yet, otherwise `false`. |
| `didRejoin` | `true` if the member left the server and joined again, otherwise `false`. |
| `startedOnboarding` | `true` if the member started the server's onboarding, otherwise `false`. |
| `completedOnboarding` | `true` if the member finished the server's onboarding, otherwise `false`. |
| `bypassesVerification` | `true` if the member can skip the server's verification requirements, otherwise `false`. Can be changed with [`$setMemberFlags[]`](./setMemberFlags.md). |
| `flags` | All the member's [flags](https://discord.com/developers/docs/resources/guild#guild-member-object-guild-member-flags) as one number. |

```admonish note
The function only works in a server, and the user has to be a member of it. If they aren't, the function returns the error `Could not find that member in this server`.
```

## Example
```
$nomention
Joined: <t:$memberData[;joinedAt]:D>
Nickname: $memberData[;nickname]
Pending: $memberData[;pending]
Bypasses verification: $memberData[;bypassesVerification]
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
    Joined: <div class="discord-time-mark">March 17, 2024</div>
    Nickname: Rainbow
    Pending: false
    Bypasses verification: false
```

Checking whether the mentioned member is timed out:

```
$nomention
$if[$memberData[$mentioned[1];timeoutUntil]==]
$username[$mentioned[1]] isn't timed out.
$else
$username[$mentioned[1]] is timed out until <t:$memberData[$mentioned[1];timeoutUntil]:f>.
$endif
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <@BDFD Support>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    BDFD Support isn't timed out.
```

```admonish question title="What is this?"
How [`$mentioned[]`](./mentioned.md), [`$username[]`](./usernameComplex.md) and [`$if`](./if.md) work?
```
