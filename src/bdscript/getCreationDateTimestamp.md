# $getCreationDateTimestamp
Returns the creation date of any valid Discord Snowflake ID as a [unix timestamp](https://www.unixtimestamp.com/).

## Syntax
```
$getCreationDateTimestamp[ID;(Time unit)]
```

### Parameters
- `ID` `(Type: Snowflake || Flag: Required)`: The ID from which to get the creation date. The ID can be a `User ID`, a `Server ID`, a `Role ID`, a `Channel ID`, a `Message ID` or an `Emoji ID`.
- `Time unit` `(Type: Enum || Flag: Optional)`: The unit of the timestamp. Defaults to `s`.

```admonish info title="Possible input"
Time unit value can either be:
- `s` (seconds)
- `ms` (milliseconds)
```

## Example
```
$nomention
$getCreationDateTimestamp[$authorID]
$getCreationDateTimestamp[$authorID;ms]
Your account was created on <t:$getCreationDateTimestamp[$authorID]:D>.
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
    1513176477
    1513176477151
    Your account was created on <div class="discord-time-mark">December 13, 2017</div>.
```

```admonish note
For more info about UNIX timestamps on Discord click [here](../resources/discordTimestamps.md). To get the creation date as text, use [`$creationDate[]`](./creationDate.md).
```

```admonish question title="What is this?"
How [`$authorID`](./authorID.md) works?
```
