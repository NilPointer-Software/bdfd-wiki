# $addSoundboardSound
Adds a sound to the current server's soundboard from a link to an MP3 or OGG file. It can also return the new sound's ID.

## Syntax
```
$addSoundboardSound[Name;URL;(Volume;Emoji;Return ID)]
```

### Parameters
- `Name` `(Type: String || Flag: Required)`: The name of the new sound, 2-32 characters long.
- `URL` `(Type: URL || Flag: Required)`: A link to the sound file. It has to be an MP3 or OGG file.
- `Volume` `(Type: Float || Flag: Vacantable)`: The volume of the sound, from `0` to `100` percent. Defaults to `100`.
- `Emoji` `(Type: Emoji || Flag: Vacantable)`: The emoji shown next to the sound in the soundboard. A standard emoji (like `🔔` or `:bell:`) or a custom emoji (like `<:name:id>`). Defaults to none.
- `Return ID` `(Type: Bool || Flag: Vacantable)`: Whether to return the new sound's ID (`yes`/`no`). Defaults to `no`.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `createguildexpressions` (**Create Expressions** in Discord)

```admonish warning title="Limits"
- The file can be up to **512 KB** and the sound up to **5.2 seconds** long.
- The number of soundboard slots depends on the server's boost level: **8** without boosts, **24** at level 1, **36** at level 2 and **48** at level 3.
```

## Example
```
$nomention
Added a new sound with ID `$addSoundboardSound[Chime;$message[1];80;🔔;yes]`.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://upload.wikimedia.org/wikipedia/commons/c/ce/Airplane_Chime_Sound_Effect.ogg
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Added a new sound with ID <code>1300000000000000001</code>.
```

```admonish question title="What is this?"
How [`$message[]`](./messageComplex.md) works?
```

~~~admonish fail title="It's important!"
- A name of the wrong length, a volume outside `0`-`100` or a file over 512 KB returns an error and no sound is added.
- A link to a file that isn't an MP3 or OGG file returns an error:

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example https://cdn.discordapp.com/embed/avatars/0.png
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$addSoundboardSound</code> at <code>2:74</code> returned an error: The sound must be an MP3 or OGG file
```

- When the sound is longer than 5.2 seconds or all soundboard slots are used, Discord refuses the sound and the function returns an error with Discord's reason.
~~~

```admonish tip
To list the server's sounds, use [`$soundboardSounds[]`](./soundboardSoundsComplex.md). To delete a sound, use [`$deleteSoundboardSound[]`](./deleteSoundboardSound.md) with its name or the returned ID.
```
