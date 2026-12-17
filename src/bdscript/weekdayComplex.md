# $weekday[]
Returns the day of the week of a [unix timestamp](https://www.unixtimestamp.com/) in English: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday` or `Sunday`.

## Syntax
```
$weekday[(Unix timestamp)]
```

### Parameters
- `Unix timestamp` `(Type: Integer || Flag: Optional)`: The timestamp in seconds. Uses the current time when left empty.

## Example
`1798761600` is January 1, 2027 at midnight UTC. In New York, it is still December 31:
```
$nomention
In UTC: $weekday[1798761600]
$time[America/New_York]
In New York: $weekday[1798761600]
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
    In UTC: Friday
    In New York: Thursday
```

```admonish info title="Timezone"
The day is taken in the timezone set with [`$time[]`](./time.md), UTC by default. To turn a date written as text into a timestamp, use [`$parseDate[]`](./parseDate.md).
```

```admonish question title="What is this?"
How [`$time[]`](./time.md) works?
```
