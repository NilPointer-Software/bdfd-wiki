# $onboarding
Returns a property of the current server's onboarding: the questions and default channels Discord shows new members of a Community server when they join.

## Syntax
```
$onboarding[Property;(Prompt index;Separator)]
```

### Parameters
- `Property` `(Type: Enum || Flag: Required)`: The property to return. One of:
    - `enabled`: `true` if onboarding is turned on, `false` otherwise.
    - `mode`: `default` or `advanced`. In `default` mode, only the default channels count towards Discord's onboarding requirements. In `advanced` mode, the channels given by the questions count too.
    - `defaultChannelIDs`: the IDs of the channels every new member sees.
    - `promptCount`: how many questions the onboarding has.
    - `promptIDs`: the IDs of all questions.
    - `promptTitles`: the titles of all questions.
    - `promptType`: `multipleChoice` or `dropdown`. Needs a prompt index.
    - `promptRequired`: `true` if members must answer the question. Needs a prompt index.
    - `promptSingleSelect`: `true` if members can only pick one answer. Needs a prompt index.
    - `promptInOnboarding`: `true` if the question is shown when joining, `false` if it's only in the Channels & Roles page. Needs a prompt index.
    - `optionIDs`, `optionTitles`, `optionDescriptions`, `optionEmojis`: the IDs, titles, descriptions or emojis of the question's answers. Need a prompt index.
    - `optionRoleIDs`, `optionChannelIDs`: the roles or channels given by the question's answers, all answers together. Need a prompt index.
- `Prompt index` `(Type: Integer || Flag: Vacantable)`: The question to read, starting at 1. Only needed for the properties that say so.
- `Separator` `(Type: String || Flag: Vacantable)`: The text put between values when the property returns a list. Defaults to `, `.

### Permissions
Required permissions that the bot must have for this function to work properly:
- `manageserver`

## Example
```
$nomention
Onboarding enabled: $onboarding[enabled]
Mode: $onboarding[mode]
Questions: $onboarding[promptCount]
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
    Onboarding enabled: false
    Mode: default
    Questions: 0
```

### Reading a Question
Give the prompt index to read the answers of one question.
```
$nomention
Questions: $onboarding[promptTitles;; | ]
Answers to the first question: $onboarding[optionTitles;1]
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
    Questions: What are you here for? | Which games do you play?
    Answers to the first question: Chatting, Events, Giveaways
```

```admonish warning
- Onboarding is a feature of Community servers. In other servers, `enabled` returns `false` and `promptCount` returns `0`.
- A prompt index lower than 1 or higher than the number of questions returns an error.
```

```admonish question title="What is this?"
To turn onboarding on or off, or to change its mode and default channels, use [`$modifyOnboarding[]`](./modifyOnboarding.md).
```
