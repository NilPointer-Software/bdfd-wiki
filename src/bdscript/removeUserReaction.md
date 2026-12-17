# $removeUserReaction
Removes one user's reaction from a message.

## Syntax
```
$removeUserReaction[Channel ID;Message ID;Emoji;(User ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel that the message belongs to. Leave it empty to use the current channel.
- `Message ID` `(Type: Snowflake || Flag: Required)`: The message to remove the reaction from.
- `Emoji` `(Type: Emoji || Flag: Required)`: The emoji of the reaction to remove.
- `User ID` `(Type: Snowflake || Flag: Vacantable)`: The user whose reaction is removed. Defaults to the command author.

```admonish note title="Permissions"
Removing another user's reaction needs the **Manage Messages** permission in the channel.
```

## Example
```
$nomention
$removeUserReaction[;$message[1];🍕;$message[2]]
Removed the 🍕 reaction of $username[$message[2]].
```

### Before
``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    Pizza tonight?
  reactions:
    - emoji: https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f355.png
      name: ":pizza:"
      count: 2
```
\
### After
``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    Pizza tonight?
  reactions:
    - emoji: https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f355.png
      name: ":pizza:"
      count: 1
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1216863258708021248 729343563401265193
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Removed the 🍕 reaction of Nicky.
```

### Removing Your Own Reaction
Without a user ID, the command author's reaction is removed:
```
$nomention
$removeUserReaction[;$message[1];🍕]
Removed your 🍕 reaction.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1216863258708021248
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Removed your 🍕 reaction.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) and [`$username[]`](./usernameComplex.md) work?
```

```admonish tip
To remove everyone's reactions with an emoji, or all reactions at once, use [`$clearReactions[]`](./clearReactions.md).
```
