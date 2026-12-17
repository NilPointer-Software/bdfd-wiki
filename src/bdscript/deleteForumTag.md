# $deleteForumTag
Deletes a tag from a forum channel. Posts that had it stop showing it.

## Syntax
```
$deleteForumTag[Channel ID;Tag name/ID]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The forum or media channel to delete the tag from. You can also give the ID of a post in that forum. Leave it empty to use the current channel, which works when the command is used inside a forum post.
- `Tag name/ID` `(Type: String || Flag: Required)`: The name or ID of the tag to delete. Names are matched without regard to upper and lower case.

```admonish note
If the forum has no tag with that name or ID, the function returns the error `The forum has no tag named "..."`.
```

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

## Example
```
$nomention
$deleteForumTag[$mentionedChannels[1];idea]
Deleted the Idea tag from <#$mentionedChannels[1]>.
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
    Deleted the Idea tag from <#suggestions>.
```

## Related Functions
- [`$forumTags[]`](./forumTags.md)
- [`$addForumTag[]`](./addForumTag.md)
- [`$setPostTags[]`](./setPostTags.md)
