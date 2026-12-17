# Discord Timestamps
Discord timestamps are used to provide time in multiple formats. The information is given according to the user's timezone and locale. Discord timestamps are built with the Unix Time system, meaning that they are dynamic. These can be used by anyone; This includes users, webhooks, and applications.

## Syntax
Timestamp syntax: `<t:unixTime:Style>`

## Styles
Here's a list of all supported time format styles.

| Style | Input | Output | Description |
| :---: | :---: | :---: | :---: |
| t | <t:1667219160:t> | 12:26 AM  | Short Time |
| T | <t:1667219160:T> | 12:26:00 AM | Long Time |
| d | <t:1667219160:d> | 10/31/2022 | Short Date |
| D | <t:1667219160:D> | October 31, 2022 | Long Date |
| f | <t:1667219160:f> | October 31, 2022 12:26 AM  | Short Date/Time |
| F | <t:1667219160:F> | Monday, October 31, 2022 12:26 AM | Long Date/Time |
| R | <t:1667219160:R> | 27 minutes ago | Relative Time |

```admonish note
The default style is `f`, if no style provided.
```

```admonish tip
You can use a generator such as the [LK Forge Discord Timestamp Generator](https://lkforge.com/tools/worldclock/discord-timestamp/) to build timestamps in every style with a live preview.
```

## Usability
Functions which return UNIX timestamp:
- [`$getEmbedData[]`](../getEmbedData.md)
- [`$getTimestamp`](../getTimestamp.md)
- [`$getTimestamp[]`](../getTimestampComplex.md)
- [`$hostingExpireTime`](../hostingExpireTime.md)
- [`$hostingExpireTime[]`](../hostingExpireTimeComplex.md)
- [`$lastPinTimestamp`](../lastPinTimestamp.md)
- [`$messageEditedTimestamp[]`](../messageEditedTimestamp.md)
- [`$premiumExpireTime`](../premiumExpireTime.md)

### Example
```
$nomention
<t:$getTimestamp:D>
```
![image](https://user-images.githubusercontent.com/113247745/199022364-84ebdc91-4259-4f1f-9299-832784349db4.png)

