# $calendarWeek[]
Returns the [ISO 8601 week number](https://en.wikipedia.org/wiki/ISO_week_date), from `1` to `53`, of a [unix timestamp](https://www.unixtimestamp.com/). Weeks start on Monday, and week `1` is the week that contains the first Thursday of the year.

## Syntax
```
$calendarWeek[(Unix timestamp)]
```

### Parameters
- `Unix timestamp` `(Type: Integer || Flag: Optional)`: The timestamp in seconds. Uses the current time when left empty.

## Example
`1798156800` is December 25, 2026 and `1798761600` is January 1, 2027, both at midnight UTC:
```
$nomention
Christmas 2026 is in week $calendarWeek[1798156800].
New Year's Day 2027 is in week $calendarWeek[1798761600].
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
    Christmas 2026 is in week 52.
    New Year's Day 2027 is in week 53.
```

```admonish info title="Week Year"
As the example shows, the first days of January can belong to the last week of the previous year (`52` or `53`), and the last days of December can belong to week `1` of the next year.
```

```admonish info title="Timezone"
The week is counted in the timezone set with [`$time[]`](./time.md), UTC by default. To turn a date written as text into a timestamp, use [`$parseDate[]`](./parseDate.md).
```
