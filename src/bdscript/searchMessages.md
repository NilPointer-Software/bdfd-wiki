# $searchMessages
Searches the server's messages, like Discord's search bar, and returns the IDs of the matching messages, newest first. Returns up to 25 IDs.

## Syntax
```
$searchMessages[Query;(Channel ID;Author ID;Limit;Separator)]
```

### Parameters
- `Query` `(Type: String || Flag: Emptiable)`: The text to search for. Leave it empty to find all messages that match the other filters.
- `Channel ID` `(Type: Snowflake || Flag: Vacantable)`: Only search in this channel. Searches the whole server when left empty.
- `Author ID` `(Type: Snowflake || Flag: Vacantable)`: Only find messages sent by this user.
- `Limit` `(Type: Integer || Flag: Vacantable)`: How many IDs to return, from `1` to `25`. Defaults to `25`.
- `Separator` `(Type: String || Flag: Vacantable)`: The text between the IDs. Defaults to `, `.

```admonish info
You need at least one of `Query`, `Channel ID` or `Author ID`. Returns nothing when no message matches. Only works in servers.
```

## Example
Finding the latest message in the channel that contains a word:
```
$nomention
$var[found;$searchMessages[$message;$channelID;;1]]
Latest match: $getMessage[$channelID;$var[found]]
Sent by <@$getMessage[$channelID;$var[found];authorID]>
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    The giveaway ends on Friday at 6 PM!
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example friday
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Latest match: The giveaway ends on Friday at 6 PM!
    Sent by <@Kuba>
```

```admonish warning title="New Messages"
Discord adds messages to its search a while after they are sent, often after more than a minute. Very new messages, including the one that ran the command, usually aren't found yet. If Discord hasn't finished preparing the server's search, the function returns an error asking you to try again in a few seconds.
```

```admonish note
Like Discord's search bar, the search ignores letter case. The bot only finds messages in channels it can read.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `readmessagehistory`

The bot also needs the [`Message Content Intent`](../guides/introduction/gatewayIntents.md#message-content-intent).

```admonish question title="What is this?"
How [`$var[]`](./var.md), [`$message`](./message.md) and [`$getMessage[]`](./getMessage.md) work?
```
