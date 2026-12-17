# $parseDate
Turns a date written as text into a [unix timestamp](https://www.unixtimestamp.com/) in seconds.

## Syntax
```
$parseDate[Date;(Format)]
```

### Parameters
- `Date` `(Type: String || Flag: Required)`: The date to read.
- `Format` `(Type: String || Flag: Vacantable)`: How the date is written, made of the tokens below. When left empty, `Date` must use one of the default formats.

```admonish info title="Default Formats"
Without `Format`, `Date` can be written as:
- `YYYY-MM-DD`, like `2026-12-25`
- `YYYY-MM-DD HH:mm`, like `2026-12-25 18:30`
- `YYYY-MM-DD HH:mm:ss`, like `2026-12-25 18:30:00`
- ISO 8601, like `2026-12-25T18:30`, `2026-12-25T18:30:00` or, with a timezone, `2026-12-25T18:30:00+01:00` and `2026-12-25T18:30:00Z`
```

```admonish info title="Format Tokens"
- `YYYY`: year, 4 digits
- `MM`: month as a number (`1` to `12`)
- `MMM`: short month name (`Dec`)
- `MMMM`: full month name (`December`)
- `DD`: day of the month
- `HH`: hour from `0` to `23`
- `hh`: hour from `1` to `12`, used together with `A`
- `A`: `AM` or `PM`
- `mm`: minute
- `ss`: second

Any other character must appear in `Date` exactly as it is in `Format`. Month names and `AM`/`PM` are not case-sensitive. A missing year is the current one, a missing month or day is `1`, and a missing time is midnight.
```

## Example
```
$nomention
$parseDate[2026-12-25]
$parseDate[2026-12-25 18:30]
$parseDate[2026-12-25T18:30:00+01:00]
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
    1798156800
    1798223400
    1798219800
```

~~~admonish example
Example with a custom format, in the Europe/Warsaw timezone, shown as a [Discord timestamp](../resources/discordTimestamps.md):

```
$nomention
$time[Europe/Warsaw]
The event starts <t:$parseDate[$message;DD.MM.YYYY HH:mm]:F>.
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 31.12.2026 20:00
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The event starts <div class="discord-time-mark">Thursday, December 31, 2026 8:00 PM</div>.
```

Discord shows the time in each reader's own timezone. The bot sent `<t:1798743600:F>`.
~~~

~~~admonish example
Example with a month name and a 12-hour clock:

```
$nomention
$parseDate[$message;MMMM DD, YYYY hh:mm A]
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example December 25, 2026 06:30 PM
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    1798223400
```
~~~

```admonish info title="Timezone"
Dates without a timezone are read in the timezone set with [`$time[]`](./time.md), UTC by default. A date with a timezone, like `2026-12-25T18:30:00+01:00`, keeps its own.
```

```admonish warning title="Errors"
The function returns an error when `Date` doesn't match the format, when the date doesn't exist (like `2026-02-30` or minute `61`), or when the time is skipped in the chosen timezone because the clocks go forward then.
```

```admonish question title="What is this?"
How [`$time[]`](./time.md) and [`$message`](./message.md) works?
```
