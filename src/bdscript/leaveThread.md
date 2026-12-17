# $leaveThread
Makes the bot leave a thread.

## Syntax
```
$leaveThread[Thread ID]
```

### Parameters
- `Thread ID` `(Type: Snowflake || Flag: Emptiable)`: The thread to leave. Leave it empty to use the current thread.

```admonish warning
Sending a message in a thread makes the bot a member again. When the command runs inside the thread it leaves, make sure the bot's response isn't sent there, or the bot rejoins the thread right away.
```

```admonish note
The function returns an error when the given channel isn't a thread.
```

## Example
```
$nomention
$leaveThread[$message]
I left <#$message>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 1100000000000000001
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    I left <#Bot Lounge>.
```

```admonish info title="Read more"
For more information, read the [Threads Guide](../guides/general/threads.md).
```
