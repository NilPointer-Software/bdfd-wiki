# $deleteInvite
Deletes (revokes) an invite, so it can't be used anymore.

## Syntax
```
$deleteInvite[Invite code/link]
```

### Parameters
- `Invite code/link` `(Type: String || Flag: Required)`: The invite to delete. Both the code (e.g. `a1B2c3D`) and the full link (e.g. `https://discord.gg/a1B2c3D` or `https://discord.com/invite/a1B2c3D`) work.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels` (in the invite's channel) or `manageserver`

## Example
```
$nomention
$deleteInvite[$message]
The invite was revoked!
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://discord.gg/a1B2c3D
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The invite was revoked!
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

```admonish note
The function returns an error if the invite doesn't exist (for example, it already expired or was deleted). Use [`$channelInvites[]`](./channelInvites.md) or [`$serverInvites[]`](./serverInvites.md) to get the codes of the existing invites.
```
