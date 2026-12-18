# $unbanID[]
Unbans a user by using their ID. You can optionally provide a reason that will be shown in the audit log.

## Syntax
```
$unbanID[User ID;(Reason)]
```

### Parameters
- `User ID` `(Type: Snowflake || Flag: Required)`: The ID of the user to unban.
- `Reason` `(Type: String || Flag: Optional, Emptiable)`: The reason shown in the audit log.

### Permissions
Required permissions that the bot must have for this function to work properly :
- `ban`

## Example
```
$nomention
$unbanID[$message[1]]
Successfully unbanned user!
```
![example](https://user-images.githubusercontent.com/69215413/126553929-c30e6bd8-63ab-4e2a-9dc5-0ec1f23d6221.png)
