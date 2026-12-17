# $soundboardSounds[]
Returns a property of each of the current server's soundboard sounds, separated by `, ` or by your own separator.

## Syntax
```
$soundboardSounds[(Separator;Property)]
```

### Parameters
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the values. Defaults to `, `.
- `Property` `(Type: Enum || Flag: Vacantable)`: What to return for each sound. Defaults to `name`. One of:
  - `name`: the sound's name.
  - `id`: the sound's ID.
  - `emoji`: the sound's emoji. A standard emoji is returned as the emoji itself, a custom emoji as its ID. Sounds without an emoji give an empty value.
  - `volume`: the sound's volume, from `0` to `100` percent.
  - `userID`: the ID of the user who added the sound.
  - `available`: `true` if the sound can be played, `false` if it can't, for example because the server lost the boosts it needed for that slot.

## Example
```
$nomention
Names: $soundboardSounds[ | ]
Emojis: $soundboardSounds[ | ;emoji]
Volumes: $soundboardSounds[ | ;volume]
Added by: $soundboardSounds[ | ;userID]
Available: $soundboardSounds[ | ;available]
IDs: $soundboardSounds[;id]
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
    Names: Chime | Train Doors
    Emojis: 🔔 | 
    Volumes: 80 | 100
    Added by: 1009018156494368798 | 1009018156494368798
    Available: true | true
    IDs: 1300000000000000001, 1300000000000000002
```

```admonish note
- The values of all properties come in the same order, so the n-th ID belongs to the n-th name.
- Only the server's own sounds are listed, not Discord's default sounds. If the server has none, the function returns nothing.
- Discord only tells the bot who added a sound when the bot has the **Create Expressions** or **Manage Expressions** permission. Without them, `userID` gives empty values.
```

```admonish tip
- Use the IDs with [`$deleteSoundboardSound[]`](./deleteSoundboardSound.md) to delete a sound, even when several sounds share a name.
- To add a sound, use [`$addSoundboardSound[]`](./addSoundboardSound.md).
```
