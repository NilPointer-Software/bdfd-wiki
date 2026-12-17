# $threadMembers
Returns the IDs of a thread's members, separated by the separator.

## Syntax
```
$threadMembers[Thread ID;(Separator;Limit)]
```

### Parameters
- `Thread ID` `(Type: Snowflake || Flag: Emptiable)`: The thread to list the members of. Leave it empty to use the current thread.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the IDs. Defaults to `, `.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many members to return, from `1` to `1000`. Defaults to `100`.

The bot needs the [`Server Members Intent`](../guides/introduction/gatewayIntents.md#server-members-intent). Without it, Discord refuses the request and the function returns an error.

```admonish note
The function returns an error when the given channel isn't a thread. To only count the members, use [`$threadUserCount`](./threadUserCount.md).
```

## Example
Inside a thread:
```
$nomention
Members of this thread: $threadMembers[]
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
    Members of this thread: 390515191819010058, 1009018156494368798
```

```admonish info title="Read more"
For more information, read the [Threads Guide](../guides/general/threads.md).
```
