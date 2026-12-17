# $deleteSoundboardSound
Deletes a sound from the current server's soundboard by its ID or name.

## Syntax
```
$deleteSoundboardSound[Sound ID/Name]
```

### Parameters
- `Sound ID/Name` `(Type: String || Flag: Required)`: The ID or the name of the sound to delete. Names are matched without regard to upper and lower case.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageemojis` (**Manage Expressions** in Discord)

To delete sounds the bot added itself, `createguildexpressions` (**Create Expressions** in Discord) is enough.

## Example
```
$nomention
$deleteSoundboardSound[$message]
Deleted the sound $message.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example chime
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Deleted the sound chime.
```

```admonish question title="What is this?"
How [`$message`](./message.md) works?
```

~~~admonish fail title="It's important!"
- When no sound has that ID or name, the function returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example Nope
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$deleteSoundboardSound</code> at <code>2:32</code> returned an error: No soundboard sound with that ID or name was found
```

- When several sounds have the same name, the function returns an error instead of guessing which one to delete. Use the sound's ID in that case.
~~~

```admonish tip
Get the sounds' IDs with [`$soundboardSounds[;id]`](./soundboardSoundsComplex.md). Discord's default sounds can't be deleted.
```
