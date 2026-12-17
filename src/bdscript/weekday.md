# $weekday
Returns the current day of the week in English: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday` or `Sunday`.

## Syntax
```
$weekday
```

## Example
```
$nomention
Today is $weekday.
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
    Today is Wednesday.
```

```admonish info title="Timezone"
You can use [`$time[]`](./time.md) to change the timezone. To get the day of the week of another date, use [`$weekday[]`](./weekdayComplex.md).
```
