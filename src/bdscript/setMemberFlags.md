# $setMemberFlags
Lets a member of the current server skip the server's verification requirements, or takes that away. The verification requirements are the ones set by the server's verification level, such as having a verified email, having an account older than 5 minutes or having been a member for 10 minutes.

## Syntax
```
$setMemberFlags[User ID;Bypass verification]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The member to change. They must be in the current server.
- `Bypass verification` `(Type: Bool || Flag: Required)`: `true` to let the member skip the verification requirements, `false` to take that away.

### Permissions
Required permissions that the bot must have for this function to work properly, one of:
- `manageserver`
- `manageroles`
- `moderatemembers`, `kick` and `ban` together

The bot's highest role must also be above the member's highest role.

## Example
```
$nomention
$setMemberFlags[$mentioned[1];true]
<@$mentioned[1]> can now skip the verification requirements.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <@Spen>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    <@Spen> can now skip the verification requirements.
```

```admonish question title="What is this?"
How [`$mentioned[]`](./mentioned.md) works?
```

~~~admonish fail title="It's important!"
Discord doesn't let the bot change a member whose highest role is the same as or above the bot's highest role, or the server owner. The function then returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <@Moderator>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$setMemberFlags</code> at <code>2:35</code> returned an error: Failed to change the member's flags! Make sure the bot has the Manage Server or Manage Roles permission. Error: Missing Permissions
```

When the user isn't a member of the server, the function returns an error: `Could not find that member in this server`.
~~~

```admonish tip
Use [`$memberData[User ID;bypassesVerification]`](./memberData.md) to check whether a member can skip the verification requirements. It returns `true` or `false`.
```
