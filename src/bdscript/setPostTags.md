# $setPostTags
Replaces the tags of a forum post. The post keeps only the tags you give, so tags that aren't listed are removed.

## Syntax
```
$setPostTags[Post ID;Tag name/ID;...]
```

### Parameters
- `Post ID` `(Type: Snowflake || Flag: Emptiable)`: The forum post to change. Leave it empty to use the current channel, which works when the command is used inside a forum post.
- `Tag name/ID` `(Type: String || Flag: Emptiable)`: The tags to apply, as tag names or IDs of the post's forum, one per argument. Names are matched without regard to upper and lower case. Leave it empty to remove every tag.

```admonish note
- A post can have at most 5 tags.
- If a tag name doesn't exist in the forum, the function returns the error `The forum has no tag named "..."`.
- If the channel isn't a post in a forum or media channel, the function returns the error `The channel is not a forum post`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managethreads`

## Example
A `!solved` command used inside a forum post:
```
$nomention
$setPostTags[;Solved]
Marked this post as solved.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !solved
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Marked this post as solved.
```

### Several Tags
```
$nomention
$setPostTags[$mentionedChannels[1];Bug;Idea]
Tagged <#$mentionedChannels[1]> with Bug and Idea.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Dark mode>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Tagged <#Dark mode> with Bug and Idea.
```

### Removing Every Tag
```
$nomention
$setPostTags[$mentionedChannels[1];]
Removed every tag from <#$mentionedChannels[1]>.
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example <#Dark mode>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Removed every tag from <#Dark mode>.
```

## Related Functions
- [`$forumTags[]`](./forumTags.md)
- [`$startForumPost[]`](./startForumPost.md)
- [`$addForumTag[]`](./addForumTag.md)
