# $soundboardSounds
Returns the names of the current server's soundboard sounds, separated by `, `.

## Syntax
```
$soundboardSounds
```

## Example
```
$nomention
This server's sounds: $soundboardSounds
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
    This server's sounds: Chime, Train Doors
```

```admonish note
- Only the server's own sounds are listed, not Discord's default sounds.
- If the server has no soundboard sounds, the function returns nothing.
```

```admonish tip
- To get the sounds' IDs, emojis or volumes, or to use your own separator, use [`$soundboardSounds[]`](./soundboardSoundsComplex.md).
- To add or delete sounds, see [`$addSoundboardSound[]`](./addSoundboardSound.md) and [`$deleteSoundboardSound[]`](./deleteSoundboardSound.md).
```
