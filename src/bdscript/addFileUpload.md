# $addFileUpload
Adds a file upload to a [modal](./newModal.md) label, so the user can attach files when submitting the modal. When the modal is submitted, [`$input[Field ID]`](./input.md) returns the link to the first file and [`$inputValues[Field ID]`](./inputValues.md) the links to all of them.

## Syntax
```
$addFileUpload[Field ID;Min files;Max files;File types;Label ID]
```

```admonish warning title="Links Expire"
The links point to Discord's servers and stop working 24 hours after the upload. Save what you need from the file before then. To keep an uploaded image for good on a premium bot, use [`$addImageUpload[]`](./addImageUpload.md) with [`$saveUploadedImage[]`](../premium/saveUploadedImage.md).
```

### Parameters
- `Field ID` `(Type: String || Flag: Required)`: The ID you pass to [`$input[]`](./input.md) and [`$inputValues[]`](./inputValues.md) to read the files. Must be between 1 and 100 characters and different from every other field ID in the modal.
- `Min files` `(Type: Integer || Flag: Emptiable)`: The minimum number of files the user must upload, from `0` to `10`. Defaults to `0`, which makes the field optional.
- `Max files` `(Type: Integer || Flag: Emptiable)`: The maximum number of files the user can upload, from `1` to `10`. Can't be less than `Min files`. Defaults to `1`, or to `Min files` if that is higher.
- `File types` `(Type: String || Flag: Emptiable)`: The kinds of files the user can upload, separated by commas, up to 10. Use `image`, `video`, `audio`, or extensions such as `.pdf` or `.txt`. Leave it empty to allow any file.
- `Label ID` `(Type: String || Flag: Required)`: The ID of the label created with [`$addLabel[]`](./addLabel.md) that holds the file upload. The label's text is shown above it.

```admonish warning
- [`$newModal[]`](./newModal.md) and [`$addLabel[]`](./addLabel.md) must come before this function. Otherwise it returns an error, such as `Modal needs to be created first` or `Label with ID "shotsLabel" does not exist, create it with $addLabel first`.
- A label holds exactly one component, so each file upload needs its own label.
- An unknown file type returns an error: `Unknown file type "pdf", expected image, video, audio or an extension like .pdf`.
```

## Example
Modals only open in response to a slash command, a button or a select menu, so this example needs a button.

1. Create three commands.

    - Code with trigger `!example`:
      ```
      $nomention
      Found a bug? Tell us about it.
      $addButton[no;report;Report a bug;primary]
      ```
    - Code with trigger `$onInteraction[report]`:
      ```
      $newModal[bugForm;Bug Report]
      $addTextInput[what;paragraph;What happened?;10;1000]
      $addLabel[shotsLabel;Screenshots;Up to 3 images]
      $addFileUpload[shots;1;3;image;shotsLabel]
      ```
    - Code with trigger `$onInteraction[bugForm]`:
      ```
      $nomention
      Thanks for the report!
      First screenshot: $input[shots]
      All screenshots: $inputValues[shots]
      ```
2. Run `!example` and click **Report a bug**. Describe the bug, upload two screenshots and submit the modal.
   ```discord yaml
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
       Found a bug? Tell us about it.
     components:
       -
         - type: primary
           label: Report a bug
   - user_id: 1009018156494368798
     username: BDFD Support
     color: "#378afa"
     bot: true
     verified: true
     content: |
       Thanks for the report!
       First screenshot: https://cdn.discordapp.com/ephemeral-attachments/.../leaderboard.png
       All screenshots: https://cdn.discordapp.com/ephemeral-attachments/.../leaderboard.png, https://cdn.discordapp.com/ephemeral-attachments/.../profile.png
   ```

```admonish question title="What is this?"
How [`$newModal[]`](./newModal.md), [`$addButton[]`](./addButton.md), [`$addTextInput[]`](./addTextInput.md), [`$addLabel[]`](./addLabel.md), [`$input[]`](./input.md) and [`$inputValues[]`](./inputValues.md) work?
```

> For more info, see the [Modals Guide](../guides/general/interactions/modals/aboutModals.md).
