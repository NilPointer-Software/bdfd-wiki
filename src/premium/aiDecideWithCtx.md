# $aiDecideWithCtx
<div class="functionTags">
  <span id="PremiumTag">Premium</span>
</div>

Asks AI a yes/no question about the Discord message context and returns `true` or `false`.

## Syntax
```
$aiDecideWithCtx[Question]
```

```admonish tip title="AI Quota"
Each call to `$aiDecideWithCtx[]` uses tokens for the message context and question, plus a short built-in instruction and the one-word answer. About [4 characters](./ai.md) = [1 token](./aiQuota.md). Use [`$aiQuota`](./aiQuota.md) to check how many tokens you have left.

Premium bots get 30,000 tokens a day, counted over the last 24 hours. After that, or on a bot without premium, AI tokens bought for the bot owner's account are used. When no tokens are left, the function returns an error.
```

### Parameters
- `Question` `(Type: String || Flag: Required)`: A yes/no question about the message context, for example: "Does this message contain profanity?".

### Returns
Returns `true` if the AI answers yes, or `false` otherwise (also when the AI's answer is unclear).

### Context provided to AI
The same Discord message context as [`$aiWithCtx[]`](./aiWithCtx.md) is automatically included, along with the first 200 characters of the message content.

## Example
```
$nomention
$if[$aiDecideWithCtx[Does this message contain profanity?]==true]
  $deletecommand
  Please keep it clean!
$endif
```

``` discord yaml
- user_id: 803569638084313098
  username: RainbowKey
  color: "#E67E22"
  content: |
    !example What the heck is going on?
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Please keep it clean!
```
\

```admonish tip
Use [`$aiDecide[]`](./aiDecide.md) if you want to provide the content to evaluate manually instead of using the message context.
```