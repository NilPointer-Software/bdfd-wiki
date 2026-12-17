# $modifyForum
Changes the defaults of a forum channel: the default reaction, how posts are sorted and shown, whether posts need a tag, and the post guidelines.

## Syntax
```
$modifyForum[Channel ID;(Default reaction;Sort order;Layout;Require tag;Post guidelines)]
```

### Parameters
- `Channel ID` `(Type: Snowflake || Flag: Emptiable)`: The forum or media channel to change. You can also give the ID of a post in that forum. Leave it empty to use the current channel, which works when the command is used inside a forum post.
- `Default reaction` `(Type: String || Flag: Vacantable)`: The emoji shown as a reaction button on every post. Use `none` to remove it.
- `Sort order` `(Type: Enum || Flag: Vacantable)`: How posts are sorted by default. See [Sort Orders](#sort-orders).
- `Layout` `(Type: Enum || Flag: Vacantable)`: How posts are shown by default. See [Layouts](#layouts). Only forum channels have a layout; media channels return an error.
- `Require tag` `(Type: Bool || Flag: Vacantable)`: Whether every new post must have at least one tag.
- `Post guidelines` `(Type: String || Flag: Vacantable)`: The guidelines shown to members when they create a post, up to 4096 characters. Use `none` to remove them.

```admonish tip
Leave a parameter empty, or use `!unchanged`, to keep its current value. At least one value has to be changed, otherwise the function returns the error `Nothing to change`.
```

### Sort Orders
- `latestActivity` - Posts with the newest messages first.
- `creationDate` - The newest posts first.

### Layouts
- `notSet` - No default; Discord picks the layout.
- `list` - Posts are shown as a list.
- `gallery` - Posts are shown as a grid of cards.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `managechannels`

## Example
```
$nomention
$modifyForum[$mentionedChannels[1];👍;creationDate;gallery;yes;Describe the problem and add a tag.]
Updated <#$mentionedChannels[1]>.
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
    Updated <#suggestions>.
```

Once a forum requires a tag, [`$startForumPost[]`](./startForumPost.md) without tags returns an error:
```
$nomention
$startForumPost[$mentionedChannels[1];Test;Hello]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !post <#suggestions>
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    ❌ Function <code>$startForumPost</code> at <code>2:48</code> returned an error: This forum requires at least one tag on every post
```

### Removing Settings
Leave the sort order and layout empty to keep them:
```
$nomention
$modifyForum[$mentionedChannels[1];none;;;no;none]
Removed the default reaction and the guidelines, and tags are optional again.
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
    Removed the default reaction and the guidelines, and tags are optional again.
```

## Related Functions
- [`$addForumTag[]`](./addForumTag.md)
- [`$startForumPost[]`](./startForumPost.md)
- [`$modifyChannel[]`](./modifyChannel.md)
