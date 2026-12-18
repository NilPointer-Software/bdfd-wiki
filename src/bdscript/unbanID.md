# $unbanID
Unbans a user by ID. You can pass the ID directly or use the ID from the last argument of the author's message.

## Syntax
```
$unbanID
$unbanID[User ID;(Reason)]
```

The parameters below apply to the second syntax. The no-argument syntax uses the ID from the last argument of the author's message.

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The ID of the user to unban.
- `Reason` `(Type: String || Flag: Optional, Emptiable)`: The reason shown in the audit log.

### Permissions
Required permissions that the bot must have for this function to work properly :
- `ban`

## Example
```
$nomention
$unbanID
Successfully unbanned user!
```
![example](https://user-images.githubusercontent.com/69215413/126553929-c30e6bd8-63ab-4e2a-9dc5-0ec1f23d6221.png)
