# $getInviteInfo
Returns information about the provided invite code or link.

## Syntax
```
$getInviteInfo[Code/Invite link;Info kind]
```

### Parameters
- `Code/Invite link` `(Type: String || Flag: Required)`: The invite code or link to get info about.
- `Info kind` `(Type: Enum || Flag: Required)`: The information to get about this invite. Available values:
  - `channel` - The channel that this invite is for.
  - `creationDate` - The creation date of this invite.
  - `inviter` - The ID of the user who created this invite.
  - `isTemporary` - Whether or not this invite is temporary.
  - `uses` - How many times this invite has been used.
  - `maxUses` - The maximum number of times this invite can be used.
  - `expiresAt` - The expiration time as a Unix timestamp in seconds. Empty if the invite never expires.
  - `maxAge` - The maximum age of this invite.
  - `guildID` - The ID of the server this invite is for.
  - `memberCount` - The server's member count.

## Example
```
$nomention
$argsCheck[>1;Please provide a valid invite code or link!]
$title[Invite Info]
$description[Uses: $getInviteInfo[$message;uses]
Channel: $getInviteInfo[$message;channel]
Date: $getInviteInfo[$message;creationDate]
Inviter: $getInviteInfo[$message;inviter]
Temporary: $getInviteInfo[$message;isTemporary]]
$color[#673ab7]
```

![Example](https://user-images.githubusercontent.com/69215413/122654170-88880280-d117-11eb-9123-947b48354ab6.png)
