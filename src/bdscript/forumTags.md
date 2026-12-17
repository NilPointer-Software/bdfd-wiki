# $forumTags
Returns the names of the tags available in a forum channel, in the order the forum shows them.

## Syntax
```
$forumTags[Channel ID;(Separator)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The forum or media channel to read. You can also give the ID of a post in that forum. Leave it empty to use the current channel, which works when the command is used inside a forum post.
- `Separator` `(Type: String || Flag: Optional)`: The text put between the tag names. Spaces are kept. Defaults to `, `.

```admonish note
If the channel isn't a forum or media channel, or a post in one, the function returns the error `The channel is not a forum or media channel`.
```

## Example
```
$nomention
Available tags: $forumTags[$mentionedChannels[1]; | ]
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
    Available tags: Bug | Idea | Solved
```

### Inside a Post
When the command is used inside a forum post, leave the channel ID empty to get the tags of that post's forum:
```
$nomention
You can tag this post with: $forumTags[]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !tags
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    You can tag this post with: Bug, Idea, Solved
```

## Related Functions
- [`$addForumTag[]`](./addForumTag.md)
- [`$deleteForumTag[]`](./deleteForumTag.md)
- [`$setPostTags[]`](./setPostTags.md)
- [`$startForumPost[]`](./startForumPost.md)
- [`$modifyForum[]`](./modifyForum.md)
