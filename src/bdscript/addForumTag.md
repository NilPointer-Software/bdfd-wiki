# $addForumTag
Adds a tag to a forum channel. Members pick from these tags when they create a post.

## Syntax
```
$addForumTag[Channel ID;Name;(Emoji;Moderated;Return tag ID)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The forum or media channel to add the tag to. You can also give the ID of a post in that forum. Leave it empty to use the current channel, which works when the command is used inside a forum post.
- `Name` `(Type: String || Flag: Required)`: The name of the tag, from 1 to 20 characters.
- `Emoji` `(Type: Emoji || Flag: Vacantable)`: The emoji shown next to the tag name. Leave it empty for a tag without an emoji.
- `Moderated` `(Type: Bool || Flag: Optional)`: Whether only members with the Manage Threads permission can apply the tag to posts. Defaults to `no`.
- `Return tag ID` `(Type: Bool || Flag: Optional)`: Whether to return the ID of the new tag. Defaults to `no`.

```admonish note
- A forum can have at most 20 tags.
- Tag names are unique. If the forum already has a tag with the same name (ignoring upper and lower case), the function returns an error.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

## Example
```
$nomention
$addForumTag[$mentionedChannels[1];Question;❓]
Added the Question tag to <#$mentionedChannels[1]>.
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
    Added the Question tag to <#suggestions>.
```

### Returning the Tag ID
```
$nomention
The new tag's ID is $addForumTag[$mentionedChannels[1];$message[2];;no;yes].
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !newtag <#suggestions> Feedback
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The new tag's ID is 1300000000000000002.
```

## Related Functions
- [`$forumTags[]`](./forumTags.md)
- [`$deleteForumTag[]`](./deleteForumTag.md)
- [`$setPostTags[]`](./setPostTags.md)
- [`$startForumPost[]`](./startForumPost.md)
