# $serverWidget
Returns a property of the current server's widget, the embeddable box that shows how many members are online and lets people join.

## Syntax
```
$serverWidget[Property]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: The property to return:
  - `enabled` - `true` if the widget is enabled in Server Settings > Widget, otherwise `false`.
  - `channelID` - The ID of the channel the widget's invite leads to. Empty if none is set.
  - `instantInvite` - The widget's invite link. Empty if no invite channel is set.
  - `presenceCount` - How many members are online.

```admonish warning
`instantInvite` and `presenceCount` only work while the widget is enabled. When it is disabled, they return an error. Check `$serverWidget[enabled]` first, as in the example below. After the widget is turned on or off, Discord can take a few minutes to catch up: right after turning it on, `instantInvite` and `presenceCount` may still return an error, and right after turning it off, they may still return data.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver` (only for `enabled` and `channelID`)

## Example
```
$nomention
$if[$serverWidget[enabled]==true]
Online now: $serverWidget[presenceCount]
$else
The server widget is disabled.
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
    The server widget is disabled.
```

After enabling the widget in Server Settings > Widget:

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
    Online now: 3
```

```admonish question title="What is this?"
How [`$if`](./if.md) works?
```
