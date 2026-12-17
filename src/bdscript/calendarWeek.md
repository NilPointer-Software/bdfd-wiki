# $calendarWeek
Returns the current [ISO 8601 week number](https://en.wikipedia.org/wiki/ISO_week_date), from `1` to `53`. Weeks start on Monday, and week `1` is the week that contains the first Thursday of the year.

## Syntax
```
$calendarWeek
```

## Example
```
$nomention
$time[Europe/Warsaw]
This is week $calendarWeek of the year.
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
    This is week 51 of the year.
```

```admonish info title="Week Year"
The first days of January can belong to the last week of the previous year (`52` or `53`), and the last days of December can belong to week `1` of the next year.
```

```admonish info title="Timezone"
You can use [`$time[]`](./time.md) to change the timezone. To get the week of another date, use [`$calendarWeek[]`](./calendarWeekComplex.md).
```

```admonish question title="What is this?"
How [`$time[]`](./time.md) works?
```
