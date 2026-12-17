# $deleteCustomImage
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Deletes a [custom image](./customImages.md) by its tag. The image disappears from the app, and its link stops working. Images already sent can keep showing for a while, because the link is cached for up to an hour and Discord keeps its own copy of images in sent messages.

## Syntax
```
$deleteCustomImage[Custom image tag]
```

### Parameters
- `Custom image tag` `(Type: String || Flag: Required)`: The tag of the custom image, as set in the app. For an image saved with [`$saveUploadedImage[]`](./saveUploadedImage.md), the tag is the file name at the end of the returned link unless you changed it in the app.

```admonish warning
- Deleting can't be undone.
- If no custom image has this tag, the function returns the error `Custom image not found`. Check with [`$customImageExists[]`](./customImageExists.md) first when the tag may be missing.
- If several custom images have the same tag, only the oldest one is deleted.
```

## Example
```
$nomention
$onlyIf[$customImageExists[$message]==true;There is no custom image with the tag $message.]
$deleteCustomImage[$message]
Deleted the custom image $message.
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
    Deleted the custom image logo.
```

```admonish question title="What is this?"
How [`$onlyIf[]`](../bdscript/onlyIf.md) and [`$message`](../bdscript/message.md) work?
```

```admonish info title="Read more"
For more information, read the [Custom Images Guide](./customImages.md).
```
