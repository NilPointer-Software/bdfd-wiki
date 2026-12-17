# $customImageURL
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Returns the permanent link of a [custom image](./customImages.md). [`$customImage[]`](./customImage.md) can only set the image of the embed, while this link works anywhere a link does, such as [`$thumbnail[]`](../bdscript/thumbnail.md), [`$addThumbnail[]`](../bdscript/addThumbnail.md) or [`$addMediaGalleryItem[]`](../bdscript/addMediaGalleryItem.md).

The link stays the same when you replace the image's file in the app. The new picture can take up to an hour to show, and messages sent before keep showing the old one, because Discord keeps its own copy.

## Syntax
```
$customImageURL[Custom image tag]
```

### Parameters
- `Custom image tag` `(Type: String || Flag: Required)`: The tag of the custom image, as set in the app. For an image saved with [`$saveUploadedImage[]`](./saveUploadedImage.md), the tag is the file name at the end of the returned link unless you changed it in the app.

```admonish warning
If no custom image has this tag, the function returns the error `Custom image not found`. Check with [`$customImageExists[]`](./customImageExists.md) first when the tag may be missing. If several custom images have the same tag, the oldest one is used.
```

## Example
```
$nomention
$title[Server Rules]
$description[Be kind and have fun!]
$thumbnail[$customImageURL[logo]]
```

``` discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: <none>
  embed:
    title: Server Rules
    description: Be kind and have fun!
    thumbnail: https://cdn.discordapp.com/embed/avatars/0.png
```

```admonish question title="What is this?"
How [`$title[]`](../bdscript/title.md), [`$description[]`](../bdscript/description.md) and [`$thumbnail[]`](../bdscript/thumbnail.md) work?
```

```admonish info title="Read more"
For more information, read the [Custom Images Guide](./customImages.md).
```
