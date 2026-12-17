# $aiDecide
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Asks AI a yes/no question about the provided content and returns `true` or `false`.

## Syntax
```
$aiDecide[Content;Question]
```

```admonish tip title="AI Quota"
Each call to `$aiDecide[]` uses tokens for the content and question, plus a short built-in instruction and the one-word answer. About [4 characters](./ai.md) = [1 token](./aiQuota.md). Use [`$aiQuota`](./aiQuota.md) to check how many tokens you have left.

Premium bots get 30,000 tokens a day, counted over the last 24 hours. After that, or on a bot without premium, AI tokens bought for the bot owner's account are used. When no tokens are left, the function returns an error.
```

### Parameters
- `Content` `(Type: String || Flag: Required)`: The content to evaluate, for example: a message or variable.
- `Question` `(Type: String || Flag: Required)`: A yes/no question about the content, for example: "Does this message contain profanity?".

### Returns
Returns `true` if the AI answers yes, or `false` otherwise (also when the AI's answer is unclear).

## Example
```
$nomention
$if[$aiDecide[$message;Is this message a question?]==true]
  That looks like a question!
$else
  That's not a question.
$endif
```

``` discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example What time is it?
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    That looks like a question!
```
\

```admonish tip
Use [`$aiDecideWithCtx[]`](./aiDecideWithCtx.md) if you want AI to automatically receive the full Discord message context.
```