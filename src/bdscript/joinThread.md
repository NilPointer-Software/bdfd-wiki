# $joinThread
Makes the bot join a thread.

## Syntax
```
$joinThread[Thread ID]
```

### Parameters
- `Thread ID` `(Type: Snowflake || Flag: Emptiable)`: The thread to join. Leave it empty to use the current thread.

```admonish tip
Sending a message in a thread also makes the bot a member of it, so you only need this function when the bot should follow a thread without posting in it.
```

```admonish note
The function returns an error when the given channel isn't a thread.
```

## Example
```
$nomention
$joinThread[$message]
I joined <#$message>!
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
    I joined <#Bot Lounge>!
```

```admonish info title="Read more"
For more information, read the [Threads Guide](../guides/general/threads.md).
```
