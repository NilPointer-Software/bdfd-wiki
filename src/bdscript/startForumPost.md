# $startForumPost
Creates a post in a forum channel, with a title, a first message and optional tags.

## Syntax
```
$startForumPost[Forum channel ID;Title;Content;(Tags;Return post ID)]
```

### Parameters
- `Forum channel ID` `(Type: Snowflake || Flag: Required)`: The forum or media channel to create the post in.
- `Title` `(Type: String || Flag: Required)`: The title of the post, up to 100 characters.
- `Content` `(Type: String || Flag: Required)`: The text of the post's first message, up to 2000 characters.
- `Tags` `(Type: String || Flag: Vacantable)`: The tags to apply, as tag names or IDs separated by commas, for example `Bug, Idea`. Names are matched without regard to upper and lower case. Leave it empty for a post without tags.
- `Return post ID` `(Type: Bool || Flag: Optional)`: Whether to return the ID of the new post. Defaults to `no`.

```admonish note
- A post can have at most 5 tags.
- If a tag name doesn't exist in the forum, the function returns the error `The forum has no tag named "..."`.
- If the forum requires a tag on every post (see [`$modifyForum[]`](./modifyForum.md)), leaving the tags empty returns an error.
```

```admonish tip
A forum post is a thread, so the post ID works with the thread functions, such as [`$editThread[]`](./editThread.md) and [`$threadAddMember[]`](./threadAddMember.md).
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `sendmessages`

## Example
```
$nomention
Created your post: <#$startForumPost[$mentionedChannels[1];Dark mode;Please add a dark mode to the dashboard.;Idea;yes]>
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#suggestions>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Created your post: <#Dark mode>
```

### Several Tags
```
$nomention
$startForumPost[$mentionedChannels[1];Login fails;The login page shows an error.;Bug, Idea]
Posted.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#suggestions>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Posted.
```

## Related Functions
- [`$forumTags[]`](./forumTags.md)
- [`$setPostTags[]`](./setPostTags.md)
- [`$modifyForum[]`](./modifyForum.md)
- [`$startThread[]`](./startThread.md)
