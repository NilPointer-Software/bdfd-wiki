# $customImageCount
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Returns how many [custom images](./customImages.md) the bot has. This counts the images uploaded in the app and the ones saved with [`$saveUploadedImage[]`](./saveUploadedImage.md).

## Syntax
```
$customImageCount
```

```admonish info title="Limit"
A bot can have at most 200 custom images. When it has 200, [`$saveUploadedImage[]`](./saveUploadedImage.md) returns an error until you delete some, in the app or with [`$deleteCustomImage[]`](./deleteCustomImage.md).
```

## Example
```
$nomention
This bot has $customImageCount of 200 custom images.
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
  content: |
    This bot has 1 of 200 custom images.
```

```admonish info title="Read more"
For more information, read the [Custom Images Guide](./customImages.md).
```
