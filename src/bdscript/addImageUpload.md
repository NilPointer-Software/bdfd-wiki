# $addImageUpload
Adds an image upload field to a [modal](./newModal.md), so the user can attach one PNG, JPEG or GIF image when submitting it. When the modal is submitted, [`$input[Field ID]`](./input.md) returns the link to the image.

Unlike [`$addFileUpload[]`](./addFileUpload.md), this function adds its own label, so you don't need [`$addLabel[]`](./addLabel.md).

## Syntax
```
$addImageUpload[Field ID;Label;(Description;Required)]
```

```admonish warning title="Limit"
A modal can have at most 5 fields, and each image upload counts as one.
```

```admonish warning title="Links Expire"
The link points to Discord's servers and stops working 24 hours after the upload. On a premium bot, [`$saveUploadedImage[Field ID]`](../premium/saveUploadedImage.md) saves the image as a custom image and returns a link that keeps working.
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID you pass to [`$input[]`](./input.md) to read the image. Must be between 1 and 100 characters and different from every other field ID in the modal.
- `Label` `(Type: String || Flag: Required)`: The title shown above the upload field. Must be between 1 and 45 characters.
- `Description` `(Type: String || Flag: Vacantable)`: Smaller text shown under the title. Can't be longer than 100 characters.
- `Required` `(Type: Bool || Flag: Optional)`: Whether the user must upload an image before submitting the modal. Defaults to `yes`. If set to `no` and the user uploads nothing, `$input[]` returns nothing.

```admonish warning
[`$newModal[]`](./newModal.md) must come before this function. Otherwise it returns the error `Modal needs to be created first`.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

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
      What a cute pet! $input[photo]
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
       What a cute pet! https://cdn.discordapp.com/ephemeral-attachments/.../cat.png
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md) and [`$input[]`](./input.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
