# $activeThreads
Returns the IDs of the active (not archived) threads and forum posts the bot can see, separated by the separator.

## Syntax
```
$activeThreads[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: Only list the threads of this channel or forum. Leave it empty to list the threads of the whole server.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the IDs. Defaults to `, `.

```admonish note
Archived threads aren't included. To list them, use [`$archivedThreads[]`](./archivedThreads.md). The function returns nothing when there are no active threads.
```

## Example
```
$nomention
Active threads in this channel: $activeThreads[$channelID]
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
    Active threads in this channel: 1100000000000000002, 1100000000000000001
```

```admonish info title="Read more"
For more information, read the [Threads Guide](../guides/general/threads.md).
```
