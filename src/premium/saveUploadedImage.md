# $saveUploadedImage
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Saves the image a user uploaded in a [modal](../bdscript/newModal.md) as a [custom image](./customImages.md) and returns its permanent link. The image then shows in the app with your other custom images, and works with [`$customImage[]`](./customImage.md), [`$customImageURL[]`](./customImageURL.md) and the other custom image functions.

Use it in the `$onInteraction[]` command that runs when the modal is submitted. The link [`$input[]`](../bdscript/input.md) returns for an upload points to Discord's servers and stops working after 24 hours, while the link this function returns keeps working until you delete the image.

## Syntax
```
$saveUploadedImage[Field ID]
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID of the upload field, as set in [`$addImageUpload[]`](../bdscript/addImageUpload.md) or [`$addFileUpload[]`](../bdscript/addFileUpload.md).

```admonish info title="Tag and Name"
The saved image gets the uploaded file's name as its name. Its tag is the file name at the end of the returned link, for example `cat-UjA49JPQ.png` for an upload named `cat.png`. It's built from the uploaded file's name:
- characters other than letters, digits, `_` and `-` become `_`, and the name is cut to 64 characters (an empty name becomes `image`);
- then come a `-` and 8 random characters;
- the extension matches the image's real format: `.png`, `.jpg` or `.gif`.

You can change the name and the tag in the app.
```

```admonish warning title="Limits"
- A bot can have at most 200 custom images. Use [`$customImageCount`](./customImageCount.md) to check how many it has, and [`$deleteCustomImage[]`](./deleteCustomImage.md) to make room.
- The image must be a PNG, JPEG or GIF of at most 10 MB, and at most 8192 pixels per side and 16 megapixels in total.

When the image breaks one of these rules, the function returns one of these errors:
- `Custom image limit reached (200 per bot)`
- `Image is larger than 10 MB`
- `Image is too large (max 8192 pixels per side and 16 megapixels)`
- `File is not a PNG, JPEG or GIF image`
```

```admonish note
- If the field is optional and the user uploaded nothing, the function returns nothing and saves nothing.
- With [`$addFileUpload[]`](../bdscript/addFileUpload.md), only the first uploaded file is saved, and it must be an image. Set its `File types` to `.png,.jpg,.jpeg,.gif`, because `image` also lets users pick formats such as WebP that this function can't save. [`$addImageUpload[]`](../bdscript/addImageUpload.md) does this for you.
- Using the function more than once for the same field in one command returns the same link and saves the image only once.
```

```admonish warning
The function returns an error when it's used:
- in a message command: ``This function can be only used in `$onInteraction` callback``
- in a command that isn't answering a modal submit, such as a button click or a slash command: `This function can be only used when responding to a modal submit`
- with a `Field ID` that isn't an upload field of the submitted modal: `The modal has no image upload field with this ID`
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button. [`$ignoreLinks`](../bdscript/ignoreLinks.md) keeps the bot from sending the image as a separate file, so the link shows as text.

1. Create three commands.

    - Code with trigger `!pet`:
      ```
      $nomention
      Show us your pet!
      $addButton[no;petPhoto;Upload a photo;primary]
      ```
    - Code with trigger `$onInteraction[petPhoto]`:
      ```
      $newModal[petForm;Pet Photo]
      $addImageUpload[photo;Your pet;PNG, JPEG or GIF]
      ```
    - Code with trigger `$onInteraction[petForm]`:
      ```
      $nomention
      $ignoreLinks
      Saved your pet photo for good: $saveUploadedImage[photo]
      ```
2. Run `!pet` and click **Upload a photo**. Upload a picture and submit the modal.
   ```discord yaml
   - user_id: 390515191819010058
     username: Kuba
     color: "#E67E22"
     content: |
       !pet
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Show us your pet!
     components:
       -
         - type: primary
           label: Upload a photo
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Saved your pet photo for good: https://botdesignerdiscord.com/mirror/123456/img/cat-UjA49JPQ.png
   ```

```admonish question title="What is this?"
How [`$newModal[]`](../bdscript/newModal.md), [`$addButton[]`](../bdscript/addButton.md), [`$addImageUpload[]`](../bdscript/addImageUpload.md) and [`$ignoreLinks`](../bdscript/ignoreLinks.md) work?
```

```admonish info title="Read more"
For more information, read the [Custom Images Guide](./customImages.md) and the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
```
