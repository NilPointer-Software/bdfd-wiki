# $archivedThreads
Returns the IDs of a channel's archived threads, newest first, separated by the separator.

## Syntax
```
$archivedThreads[Channel ID;(Public/Private;Limit;Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The channel or forum to list the archived threads of. Leave it empty to use the current channel.
- `Public/Private` `(Type: Enum || Flag: Vacantable)`: Which archived threads to list, `public` or `private`. Defaults to `public`.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many threads to return, from `1` to `100`. Defaults to `50`.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the IDs. Defaults to `, `.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`
- `managethreads` (only for `private`)

```admonish note
Threads are sorted by the time they were archived, the most recently archived first. The function returns nothing when the channel has no archived threads. To list the threads that aren't archived, use [`$activeThreads[]`](./activeThreads.md).
```

## Example
```
$nomention
Last 2 archived threads: $archivedThreads[$channelID;public;2]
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
    Last 2 archived threads: 1100000000000000002, 1100000000000000001
```

### Private Threads
```
$nomention
Archived private threads: $archivedThreads[$channelID;private]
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
    Archived private threads: 1100000000000000003
```

```admonish info title="Read more"
For more information, read the [Threads Guide](../guides/general/threads.md).
```
