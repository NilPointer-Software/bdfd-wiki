# $customImageExists
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Returns `true` if the bot has a [custom image](./customImages.md) with the given tag, otherwise `false`. Use it before [`$customImageURL[]`](./customImageURL.md) or [`$deleteCustomImage[]`](./deleteCustomImage.md), which return an error when the tag doesn't exist.

## Syntax
```
$customImageExists[Custom image tag]
```

### Parameters
- `Custom image tag` `(Type: String || Flag: Required)`: The tag of the custom image, as set in the app. For an image saved with [`$saveUploadedImage[]`](./saveUploadedImage.md), the tag is the file name at the end of the returned link unless you changed it in the app.

## Example
```
$nomention
$if[$customImageExists[$message]==true]
The custom image $message exists.
$else
There is no custom image with the tag $message.
$endif
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example banner
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    There is no custom image with the tag banner.
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example logo
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    The custom image logo exists.
```

```admonish question title="What is this?"
How [`$if[]`](../bdscript/if.md) and [`$message`](../bdscript/message.md) work?
```

```admonish info title="Read more"
For more information, read the [Custom Images Guide](./customImages.md).
```
