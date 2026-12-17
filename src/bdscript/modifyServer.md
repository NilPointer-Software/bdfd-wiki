# $modifyServer
Changes the settings of the current server: its name, icon, banner, description, special channels, AFK timeout and verification level. Settings you leave empty stay as they are.

## Syntax
```
$modifyServer[Name;(Icon URL;Banner URL;Description;System channel ID;Rules channel ID;AFK channel ID;AFK timeout;Verification level)]
```

### Parameters
- `Name` `(Type: String || Flag: Emptiable)`: The new name of the server, 2-100 characters long.
- `Icon URL` `(Type: String || Flag: Vacantable)`: A link to the new server icon. Use `!clear` to remove the icon.
- `Banner URL` `(Type: String || Flag: Vacantable)`: A link to the new server banner. Use `!clear` to remove the banner. Discord only allows banners in servers with boost level 2 or higher.
- `Description` `(Type: String || Flag: Vacantable)`: The new server description. Use `!clear` to remove it. Discord only shows the description in Community servers.
- `System channel ID` `(Type: String || Flag: Vacantable)`: The channel where Discord posts welcome and boost messages. Use `!clear` to turn these messages off.
- `Rules channel ID` `(Type: String || Flag: Vacantable)`: The channel with the server rules. Community servers only. Use `!clear` to remove it.
- `AFK channel ID` `(Type: String || Flag: Vacantable)`: The voice channel Discord moves idle members to. Use `!clear` to remove it.
- `AFK timeout` `(Type: Duration || Flag: Vacantable)`: How long a member has to be idle in voice before Discord moves them to the AFK channel. Must be `1m`, `5m`, `15m`, `30m` or `1h`.
- `Verification level` `(Type: Enum || Flag: Vacantable)`: What members must have before they can talk in the server. One of:
    - `none`: no restrictions.
    - `low`: a verified email.
    - `medium`: registered on Discord for longer than 5 minutes.
    - `high`: a member of the server for longer than 10 minutes.
    - `veryHigh`: a verified phone number.

```admonish tip
Leave an argument empty to keep its current value. `!unchanged` does the same for every argument except `Verification level`, which only accepts an empty value or a level. You only need to fill in the settings you want to change.
```

```admonish note title="Images"
The icon and banner links must point to a PNG, JPEG, GIF or WebP image of at most 10 MB. Discord only allows animated (GIF) icons and banners in boosted servers.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
$modifyServer[;;;$message]
The server description is now: $message
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Welcome to our test server!
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The server description is now: Welcome to our test server!
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

### Changing the AFK Timeout
Skip the arguments before the one you want to change by leaving them empty.
```
$nomention
$modifyServer[;;;;;;;15m]
Members who stay idle in voice are now moved to the AFK channel after 15 minutes.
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
    Members who stay idle in voice are now moved to the AFK channel after 15 minutes.
```

### Removing a Setting
Use `!clear` to remove the icon, banner, description or one of the channels.
```
$nomention
$modifyServer[;;;!clear]
The server description was removed.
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
    The server description was removed.
```

```admonish warning
- At least one setting must be given. `$modifyServer[]` returns an error.
- A name shorter than 2 or longer than 100 characters, an AFK timeout other than the five allowed values, or a channel argument that isn't a channel ID returns an error, and nothing is changed.
- Community servers can't use the `none` verification level, and only Community servers can have a rules channel. Discord rejects these changes otherwise.
```

```admonish question title="What is this?"
To read the current settings, use [`$serverData[]`](./serverData.md).
```
