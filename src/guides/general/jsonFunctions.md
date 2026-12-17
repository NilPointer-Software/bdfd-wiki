# JSON Functions
Before you read this guide, you should be familiar with what JSON is and where and how it's being used.\
You can familiarize yourself with JSON by reading a tutorial on [W3Schools](https://www.w3schools.com/js/js_json_intro.asp).

> This guide will utilize [Character Escaping](../other/characterEscaping.md) and the [`$optOff`](../../bdscript/optOff.md) function.

## $jsonParse
`$jsonParse` is the primary function used when working with JSON data.\
This function parses a JSON string into an object which can then be used by other JSON functions.

### Syntax
```
$jsonParse[JSON string]
```

### Parameters
- `JSON string` `(Type: String || Flag: Required)`: The JSON string to parse into an object.

### Examples
See examples further down the guide.

## $json
`$json` function retrieves JSON values from a specified key in the current JSON object.

> The `$json` function will return an empty string if the value is null, the key doesn't exist, no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$json[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key which will be retrieved.

### Examples

#### Without Arrays
```
$nomention
$jsonParse[{
    "username": "NightNutSky",
    "tag": "6700",
    "identity": {
        "age": 16
    }
}]

Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old
```

![](https://user-images.githubusercontent.com/70456337/217574893-2f962a57-f56c-49cd-8009-4dbeecbf7822.png)

#### With Arrays
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

Software: $json[computer;0;apps;software]
Games: $json[computer;0;apps;games]
Brands: CPU - $json[computer;1;cpu], GPU - $json[computer;1;gpu], RAM - $json[computer;1;ram]
```

![](https://user-images.githubusercontent.com/70456337/213921257-2f5cdcb5-8abb-45fb-8342-9512804bcb75.png)

## $jsonSet
`$jsonSet` sets or replaces the value at the specified JSON key.

### Syntax
```
$jsonSet[Key;...;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the value will be set or replaced.
- `Value` `(Type: Integer, Bool, Float, String || Flag: Required)`: The value to set or replace with.

### Example
```
$nomention
$jsonParse[{
    "username": "NightNutSky",
    "tag": "6700",
    "identity": {
        "age": 16
    }
}]

Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old

$jsonSet[username;Priyanuj]
$jsonSet[tag;2626]
$jsonSet[identity;age;19]

$optOff[Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old]
```

![](https://user-images.githubusercontent.com/70456337/214134724-9ea1a4fb-177e-473f-a5ca-a326829a135d.png)

## $jsonSetString
`$jsonSetString` function sets or replaces the value at the specified JSON key. Always sets the value as a string.

### Syntax
```
$jsonSetString[Key;...;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the value will be set or replaced.
- `Value` `(Type: String || Flag: Required)`: The value to set or replace with.

> This function is recommended to be used mostly in economic-related commands. Why? The next example will explain it.

### Example

- `$jsonSet`
    ```
    $nomention
    $jsonParse[{}]

    $jsonSet[balance;$message]

    Balance key was set to: $json[balance]
    ```
    ![](https://user-images.githubusercontent.com/70456337/216845249-1ff900bd-ff1f-466d-bd60-b616aa90e334.png)
- `$jsonSetString`
    ```
    $nomention
    $jsonParse[{}]

    $jsonSetString[balance;$message]

    Balance key was set to: $json[balance]
    ```
    ![](https://user-images.githubusercontent.com/70456337/216845276-62748993-567a-4022-bf59-69a77a37bc32.png)

If we set this value as a number manually, we'll encounter issues.
```
$nomention
$jsonParse[{
    "balance": 788895455566645444567
}]

Balance key: $json[balance]
```

![](https://user-images.githubusercontent.com/70456337/216845297-44217351-0485-4249-a19d-edabbe9b71fb.png)

```
$nomention
$jsonParse[{
    "balance": "788895455566645444567"
}]

Balance key: $json[balance]
```

![](https://user-images.githubusercontent.com/70456337/216845304-07a48e0c-65e7-4229-90a8-f705201dfdd5.png)

> Therefore, we should set big numbers as strings.

## $jsonSetJSON
`$jsonSetJSON` sets or replaces the value at the specified JSON key. Unlike [`$jsonSet`](#jsonset), the value is read as JSON, so you can set an object, an array, `true`, `null` or any other JSON value in one go.

### Syntax
```
$jsonSetJSON[Key;...;JSON]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the value will be set or replaced. Keys that don't exist yet are created.
- `JSON` `(Type: String || Flag: Required)`: The JSON value to set, for example `{"level": 5}`, `[1, 2, 3\]` or `"text"`. A plain word without quotes isn't valid JSON and returns an error.

```admonish warning
Escape every `]` inside the JSON value as `\]`, the same way as in [`$jsonParse`](#jsonparse).
```

### Example
```
$nomention
$jsonParse[{"username": "Kuba"}]
$jsonSetJSON[profile;{"level": 5, "badges": ["early", "helper"\]}]
$jsonSet[note;{"level": 5}]
$jsonStringify
```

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
    {"note":"{\"level\": 5}","profile":{"badges":["early","helper"],"level":5},"username":"Kuba"}
```

> `$jsonSetJSON` stored `profile` as an object, while `$jsonSet` stored `note` as a string.

## $jsonUnset
`$jsonUnset` removes the value at the specified JSON key.\
In short, the opposite of the [`$jsonSet`](#jsonset) function.

### Syntax
```
$jsonUnset[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key which will be unset.

### Example
```
$nomention
$jsonParse[{
    "username": "NightNutSky",
    "tag": "6700",
    "identity": {
        "age": 16
    }
}]

Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old

$jsonUnset[username]
$jsonUnset[tag]
$jsonUnset[identity;age]

$optOff[Username: $json[username]
Tag: $json[tag]
Age: $json[identity;age] years old]
```

![](https://user-images.githubusercontent.com/70456337/213921355-924d2647-86ff-4fc8-ac76-8edff1f82b51.png)

## $jsonClear
`$jsonClear` clears out the current JSON object.

### Syntax
```
$jsonClear
```

### Example
```
$nomention
$jsonParse[{
    "username": "NightNutSky",
    "tag": "6700",
    "identity": {
        "age": 16
    }
}]

Username: $json[username]
$jsonClear
Username: $optOff[$json[username]]
```

![](https://user-images.githubusercontent.com/70456337/214381794-e94ba5e7-b90e-4c0e-971b-ca6b350928ee.png)

## $jsonExists
`$jsonExists` checks if the specified JSON key exists in the current JSON object.

> Returns an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonExists[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key which will be checked.

### Examples
See examples further down the guide.

## $jsonKeys
`$jsonKeys` lists the keys of a JSON object, sorted alphabetically and joined with the given separator.

> Returns an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonKeys[Key;...;Separator]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the object whose keys will be listed. Leave it empty to list the keys of the root object.
- `Separator` `(Type: String || Flag: Emptiable)`: The separator placed between the keys. Pick one that the keys don't contain.

```admonish warning
`$jsonKeys` returns an error if the key doesn't exist or doesn't hold an object (for example, an array or a string), or, when the key is empty, if the root isn't an object.
```

### Example
```
$nomention
$jsonParse[{
    "username": "Kuba",
    "inventory": {"sword": 1, "apple": 12, "shield": 2}
}]
Top-level keys: $jsonKeys[;, ]
Items: $jsonKeys[inventory;, ]
```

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
    Top-level keys: inventory, username
    Items: apple, shield, sword
```

## $jsonStringify
`$jsonStringify` turns the current JSON object into a string value.

> The `$jsonStringify` function will return an empty string if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonStringify
```

### Example
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

$jsonStringify
```

![](https://user-images.githubusercontent.com/70456337/214134823-84ec207e-ab31-4ec1-8d80-ecab50701d96.png)

## $jsonPretty
`$jsonPretty` turns the current JSON object into a pretty string value.

> The `$jsonPretty` function will return an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonPretty[Indent length]
```

#### Parameters
- `Indent length` `(Type: Integer || Flag: Required)`: The length of the indentation. Usually it's `2` or `4`.

### Example
```
$nomention
$disableInnerSpaceRemoval
$jsonParse[{"computer":[{"apps":{"software":["BlueStacks","Krita","Visual Studio Code"\],"games":["GTA 5","RDR 2","CS:GO","Cyberpunk 2077"\]}},{"cpu":"Intel","gpu":"NVIDIA","ram":"XPG"}\]
}]

$jsonPretty[4]
```

> For the output to really be pretty, we have to use the [`$disableInnerSpaceRemoval`](../../bdscript/disableInnerSpaceRemoval.md) function.

![](https://user-images.githubusercontent.com/70456337/214135087-1ea9ed9c-40ab-4c29-b5c6-d0da83478487.png)

## $jsonArray
`$jsonArray` marks a specified JSON key as an array.

### Syntax
```
$jsonArray[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key which will be marked as an array.

### Example
```
$nomention
$jsonParse[{
    "games": ""
}]

Non-array `games` key:
$jsonPretty[4]

$jsonArray[games]

Array `games` key:
$optOff[$jsonPretty[4]]
```

![](https://user-images.githubusercontent.com/70456337/214134895-216af646-c494-4328-a43d-a93e6c13859d.png)

## $jsonArrayCount
`$jsonArrayCount` counts the elements in the specified JSON key.

### Syntax
```
$jsonArrayCount[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the elements will be counted.

### Example
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

$onlyIf[$jsonExists[computer;0;apps;$message]==true;The specified category doesn't exist! Available categories are `software` and `games`]
The count of the `$message` apps is $jsonArrayCount[computer;0;apps;$message]. 
```

![](https://user-images.githubusercontent.com/70456337/213921410-502456f6-b2dc-4423-849f-40f7adecdc40.png)

## $jsonArraySum
`$jsonArraySum` adds up the numbers in a JSON array. Numbers stored as strings, like `"30"`, count as numbers too.

> Returns an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonArraySum[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array to add up. Leave it empty if the root of the JSON is the array.

```admonish warning
Every element of the array has to be a number. If one isn't (text, `true`/`false`, `null`, an object or an array), the function returns an error that says which element (by position) isn't a number. An empty array returns `0`. The result is rounded to 10 decimal places.
```

### Example
```
$nomention
$jsonParse[{
    "scores": [12, 7.5, "30", -4\]
}]
Total score: $jsonArraySum[scores]
```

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
    Total score: 45.5
```

## $jsonArrayIndex
`$jsonArrayIndex` gets the array index of a given value.

> The `$jsonArrayIndex` function will return `-1` if value not found and will return an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonArrayIndex[Key;...;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the value will be searched for.
- `Value` `(Type: String, Integer, Float || Flag: Required)`: The value to search for.

### Example
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

The $message's index in `apps/software` is $jsonArrayIndex[computer;0;apps;software;$message].
```

![](https://user-images.githubusercontent.com/70456337/216845225-6830bc2b-616c-4fc6-932e-ed38be86cd4b.png)

## $jsonArrayFind
`$jsonArrayFind` finds the first object in a JSON array whose field equals the given value, and returns one of its fields. Use it to look up an entry in a list of objects, like a shop item by its ID or a player by their name.

> Returns an empty result if no object matches, if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonArrayFind[Key;...;Field;Value;Result field]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array to search. Leave it empty if the root of the JSON is the array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal.
- `Result field` `(Type: String || Flag: Emptiable)`: The field to return from the object that was found. Leave it empty to get the whole object as JSON.

```admonish info
Values are compared as text, so `456` finds both `456` and `"456"`, and an empty value finds `null`. Elements that aren't objects, and objects without the field, are skipped.
```

```admonish warning
Store Discord IDs and other long numbers as text, like `"390515191819010058"`. A JSON number that long loses its last digits, so it can't be found. The function returns an error if the key doesn't exist or isn't an array.
```

### Example
```
$nomention
$jsonParse[{
    "items": [
        {"id": "sword", "name": "Iron Sword", "price": 150},
        {"id": "shield", "name": "Wooden Shield", "price": 80}
    \]
}]
Shield price: $jsonArrayFind[items;id;shield;price]
Whole item: $jsonArrayFind[items;id;sword;]
Missing item: $jsonArrayFind[items;id;bow;price]
```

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
    Shield price: 80
    Whole item: {"id":"sword","name":"Iron Sword","price":150}
    Missing item:
```

## $jsonArrayFindIndex
`$jsonArrayFindIndex` gets the index of the first object in a JSON array whose field equals the given value. Indexes start at `0`, so you can use the result as a key in [`$json`](#json).

> Returns `-1` if no object matches, and an empty result if no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonArrayFindIndex[Key;...;Field;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array to search. Leave it empty if the root of the JSON is the array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal.

```admonish warning
Values are compared the same way as in [`$jsonArrayFind`](#jsonarrayfind): as text, so store Discord IDs as text too. The function returns an error if the key doesn't exist or isn't an array.
```

### Example
```
$nomention
$jsonParse[{
    "queue": [
        {"song": "Paranoid", "by": "MADKID"},
        {"song": "Ping! 2", "by": "Exyl"},
        {"song": "Tokyo", "by": "Leat'eq"}
    \]
}]
Ping! 2 is at index $jsonArrayFindIndex[queue;song;Ping! 2]
Unknown song: $jsonArrayFindIndex[queue;song;Unknown]
```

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
    Ping! 2 is at index 1
    Unknown song: -1
```

## $jsonArrayAppend
`$jsonArrayAppend` appends the value at the end of the specified JSON key.

### Syntax
```
$jsonArrayAppend[Key;...;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key where the value will be appended.
- `Value` `(Type: Integer, Bool, Float, String || Flag: Required)` : The value to append.

### Example
```
$nomention
$jsonParse[{
    "computer": [{
        "apps": {
            "software": ["BlueStacks", "Krita", "Visual Studio Code"\],
            "games": ["GTA 5", "RDR 2", "CS:GO", "Cyberpunk 2077"\]
        }
    },{
        "cpu": "Intel",
        "gpu": "NVIDIA",
        "ram": "XPG"
    }\]
}]

$onlyIf[$jsonExists[computer;0;apps;$message[1]]==true;The specified category doesn't exist! Available categories are `software` and `games`]

$var[value;$replaceText[$message;$message[1] ;]]

$jsonArrayAppend[computer;0;apps;$message[1];$var[value]]

A new app was added to the `$message[1]` category!
Current apps in the `$message[1]` category: $json[computer;0;apps;$message[1]]
```

![](https://user-images.githubusercontent.com/70456337/219880948-4e641b49-6f74-4b7d-939c-c1b30a96807c.png)

## $jsonArrayAppendJSON
`$jsonArrayAppendJSON` appends a value at the end of the specified JSON array. Unlike [`$jsonArrayAppend`](#jsonarrayappend), the value is read as JSON, so you can append an object, an array or any other JSON value.

### Syntax
```
$jsonArrayAppendJSON[Key;...;JSON]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array where the value will be appended. If the key doesn't exist, a new array is created, and if it holds a single value, that value becomes the first item of a new array. Leave it empty to append to the root array; if no JSON was parsed yet, the root becomes a new array.
- `JSON` `(Type: String || Flag: Required)`: The JSON value to append, for example `{"name": "Guest"}`. Text has to be in double quotes, like `"Guest"`.

```admonish warning
Escape every `]` inside the JSON value as `\]`, the same way as in [`$jsonParse`](#jsonparse).
```

### Example
```
$nomention
$jsonParse[{
    "players": [{"name": "Kuba", "score": 12}\]
}]
$jsonArrayAppendJSON[players;{"name": "BDFD Support", "score": 30}]
$jsonArrayAppend[players;{"name": "Guest", "score": 0}]
$jsonStringify
```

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
    {"players":[{"name":"Kuba","score":12},{"name":"BDFD Support","score":30},"{\"name\": \"Guest\", \"score\": 0}"]}
```

> `$jsonArrayAppendJSON` added a real object, while `$jsonArrayAppend` added the same text as a string.

## $jsonArrayPop
`$jsonArrayPop` function removes the last element of an array and returns the removed element.

### Syntax
```
$jsonArrayPop[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`:  The key of the array from which an element will be removed.

### Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Removed: $jsonArrayPop[music]

Current music:
> $jsonJoinArray[music;, ]
```

![](https://user-images.githubusercontent.com/70456337/222919990-19229a8d-9e01-49bd-865a-7d5d8a243525.png)

## $jsonArrayShift
`$jsonArrayShift` function removes the first element of an array and returns the removed element.

### Syntax
```
$jsonArrayShift[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The key of the array from which an element will be removed.

### Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Removed: $jsonArrayShift[music]

Current music:
> $jsonJoinArray[music;, ]
```

![](https://user-images.githubusercontent.com/70456337/222919976-4e9d3110-7a5f-4653-bcdd-ceaa8bfa58db.png)

## $jsonArrayUnshift
`$jsonArrayUnshift` function adds the value in the front of the array.

### Syntax
```
$jsonArrayUnshift[Key;...;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key of the array to which the value will be added.
- `Value` `(Type: Float, String, Bool, Integer || Flag: Required)`: The value to be added.

### Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

$jsonArrayUnshift[music;Side Character - Cloudfodder]

Music:
> $jsonJoinArray[music;, ]
```

![](https://user-images.githubusercontent.com/70456337/222920006-b4547509-d0bd-49b8-b2cd-9d6510f61df1.png)

## $jsonArrayUnshiftJSON
`$jsonArrayUnshiftJSON` adds a value to the front of the specified JSON array. Unlike [`$jsonArrayUnshift`](#jsonarrayunshift), the value is read as JSON, so you can add an object, an array or any other JSON value.

### Syntax
```
$jsonArrayUnshiftJSON[Key;...;JSON]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array to which the value will be added. If the key doesn't exist, a new array is created; if it holds something other than an array, the function returns an error.
- `JSON` `(Type: String || Flag: Required)`: The JSON value to add, for example `{"song": "Tokyo"}`. Text has to be in double quotes, like `"Tokyo"`.

```admonish warning
Escape every `]` inside the JSON value as `\]`, the same way as in [`$jsonParse`](#jsonparse).
```

### Example
```
$nomention
$jsonParse[{
    "queue": [{"song": "Ping! 2", "by": "Exyl"}\]
}]
$jsonArrayUnshiftJSON[queue;{"song": "Tokyo", "by": "Leat'eq"}]
$jsonStringify
```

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
    {"queue":[{"by":"Leat'eq","song":"Tokyo"},{"by":"Exyl","song":"Ping! 2"}]}
```

## $jsonArrayUpdate
`$jsonArrayUpdate` finds the first object in a JSON array whose field equals the given value, and sets one of its fields to a new value. If the object doesn't have that field yet, it's added.

> Nothing happens if no object matches or the key doesn't exist. If the key holds something other than an array (or, with an empty key, the root isn't an array), the function returns an error. To add the object when it's missing, use [`$jsonArrayUpsert`](#jsonarrayupsert).

### Syntax
```
$jsonArrayUpdate[Key;...;Field;Value;Set field;New value]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array. Leave it empty if the root of the JSON is the array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal. Values are compared the same way as in [`$jsonArrayFind`](#jsonarrayfind).
- `Set field` `(Type: String || Flag: Required)`: The field to set on the object that was found.
- `New value` `(Type: String || Flag: Emptiable)`: The new value of the field.

```admonish info
The new value is stored as a number when it looks like one, as `true` or `false` when it's one of those words (in any letter case), and as text otherwise. Whole numbers too long for JSON to keep exactly, like Discord IDs, are stored as text so they keep every digit. To store an object, an array, or text that looks like a number, use [`$jsonArrayUpdateJSON`](#jsonarrayupdatejson).
```

### Example
```
$nomention
$jsonParse[{
    "players": [
        {"name": "Kuba", "score": 12},
        {"name": "BDFD Support", "score": 30}
    \]
}]
$jsonArrayUpdate[players;name;Kuba;score;$sum[$jsonArrayFind[players;name;Kuba;score];5]]
$jsonArrayUpdate[players;name;Kuba;channel;$channelID]
$jsonStringify
```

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
    {"players":[{"channel":"1009023445271707668","name":"Kuba","score":17},{"name":"BDFD Support","score":30}]}
```

> The score was stored as the number `17`, while the channel ID was stored as text.

## $jsonArrayUpdateJSON
`$jsonArrayUpdateJSON` finds the first object in a JSON array whose field equals the given value, and sets one of its fields to a new value. Unlike [`$jsonArrayUpdate`](#jsonarrayupdate), the new value is read as JSON, so it can be an object, an array or any other JSON value.

> Nothing happens if no object matches or the key doesn't exist. If the key holds something other than an array (or, with an empty key, the root isn't an array), the function returns an error.

### Syntax
```
$jsonArrayUpdateJSON[Key;...;Field;Value;Set field;JSON]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array. Leave it empty if the root of the JSON is the array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal. Values are compared the same way as in [`$jsonArrayFind`](#jsonarrayfind).
- `Set field` `(Type: String || Flag: Required)`: The field to set on the object that was found.
- `JSON` `(Type: String || Flag: Required)`: The new value of the field, read as JSON, for example `["early", "helper"]`. Text has to be in double quotes, like `"helper"`; a plain word without quotes isn't valid JSON and returns an error.

```admonish warning
Escape every `]` inside the JSON value as `\]`, the same way as in [`$jsonParse`](#jsonparse).
```

### Example
```
$nomention
$jsonParse[{
    "players": [
        {"name": "Kuba", "score": 12},
        {"name": "BDFD Support", "score": 30}
    \]
}]
$jsonArrayUpdateJSON[players;name;Kuba;badges;["early", "helper"\]]
$jsonStringify
```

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
    {"players":[{"badges":["early","helper"],"name":"Kuba","score":12},{"name":"BDFD Support","score":30}]}
```

## $jsonArrayUpsert
`$jsonArrayUpsert` finds the first object in a JSON array whose field equals the given value and replaces it with a new object. If no object matches, the new object is added at the end of the array. This saves you from checking whether an entry exists before you update or add it.

### Syntax
```
$jsonArrayUpsert[Key;...;Field;Value;JSON]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array. If the key doesn't exist, a new array is created; if it holds something other than an array, the function returns an error. Leave it empty to use the root array; if no JSON was parsed yet, the root becomes a new array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal. Values are compared the same way as in [`$jsonArrayFind`](#jsonarrayfind).
- `JSON` `(Type: String || Flag: Required)`: The object to store, for example `{"name": "Guest", "score": 0}`.

```admonish warning
The JSON has to be an object that has `Field` set to `Value`, so it can be found again the next time. Otherwise the function returns an error. Escape every `]` inside it as `\]`, the same way as in [`$jsonParse`](#jsonparse).
```

```admonish info
The old object is replaced as a whole, so fields missing from the new object are removed. To change one field and keep the rest, use [`$jsonArrayUpdate`](#jsonarrayupdate).
```

### Example
```
$nomention
$jsonParse[{
    "players": [
        {"name": "Kuba", "score": 12}
    \]
}]
$jsonArrayUpsert[players;name;Kuba;{"name": "Kuba", "score": 20}]
$jsonArrayUpsert[players;name;Guest;{"name": "Guest", "score": 0}]
$jsonStringify
```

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
    {"players":[{"name":"Kuba","score":20},{"name":"Guest","score":0}]}
```

> `Kuba` already existed, so their object was replaced. `Guest` didn't, so a new object was added.

## $jsonArrayRemove
`$jsonArrayRemove` removes the first object in a JSON array whose field equals the given value.

> Nothing happens if no object matches or the key doesn't exist. If the key holds something other than an array (or, with an empty key, the root isn't an array), the function returns an error. Only the first matching object is removed.

### Syntax
```
$jsonArrayRemove[Key;...;Field;Value]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The JSON key of the array. Leave it empty if the root of the JSON is the array.
- `Field` `(Type: String || Flag: Required)`: The field of each object to compare, for example `id`.
- `Value` `(Type: String || Flag: Emptiable)`: The value the field has to equal. Values are compared the same way as in [`$jsonArrayFind`](#jsonarrayfind).

### Example
```
$nomention
$jsonParse[{
    "queue": [
        {"song": "Paranoid", "by": "MADKID"},
        {"song": "Ping! 2", "by": "Exyl"},
        {"song": "Tokyo", "by": "Leat'eq"}
    \]
}]
$jsonArrayRemove[queue;song;Ping! 2]
$jsonStringify
```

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
    {"queue":[{"by":"MADKID","song":"Paranoid"},{"by":"Leat'eq","song":"Tokyo"}]}
```

## $jsonArraySort
`$jsonArraySort` sorts a specific JSON array in ascending order.

> The function sorts the elements in the order of integers from lowest to highest, and then strings based on their ASCII/Unicode values.

### Syntax
```
$jsonArraySort[Key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The key of the JSON array to be sorted.

### Example
```
$nomention
$jsonParse[{
  "data": ["Oranges", "banana", 10, "apple", "Apples", 2, 30\]
}]

$jsonArraySort[data]

After sorting:
> $json[data]
```

![](https://github.com/caramellya-mei/bdfd-wiki/assets/115384748/f2dbdac1-31bb-4c60-ba93-cf7239829e09)

## $jsonArrayReverse
`$jsonArrayReverse` reverses the order of a specific JSON array.

### Syntax
```
$jsonArrayReverse[key;...]
```

#### Parameters
- `Key` `(Type: String || Flag: Emptiable)`: The key of the JSON array to be reversed.

### Example
```
$nomention
$jsonParse[{
  "fruits": ["apple", "orange", "banana", "grape"\]
}]

$jsonArrayReverse[fruits]

After reversing:
> $json[fruits]
```

![](https://github.com/caramellya-mei/bdfd-wiki/assets/115384748/25fe08af-ce52-4079-afb4-aa4c7537c25a)

## $jsonJoinArray
`$jsonJoinArray` function joins a JSON array under the specified key with the given separator.

> The `$jsonJoinArray` function will return an empty string if the value is null, the key doesn't exist, no [`$jsonParse`](#jsonparse) or [`$jsonSet`](#jsonset) function was executed, or [`$jsonClear`](#jsonclear) was executed.

### Syntax
```
$jsonJoinArray[Key;...;Separator]
```

#### Parameters
- `Key` `(Type: String || Flag: Required)`: The JSON key to an array which will be retrieved.
- `Separator` `(Type: String || Flag: Required)`: The separator which will separate the JSON keys.

### Example
```
$nomention
$jsonParse[{
    "music": ["Paranoid - MADKID", "Ping! 2 - Exyl", "Tokyo - Leat'eq"\]
}]

Music:
> $jsonJoinArray[music;, ]
```

> We separated the list with `, `.

![](https://user-images.githubusercontent.com/70456337/222919940-4476268b-2e2c-4c2c-afab-e70fbb88c507.png)
