# $bitwise
Runs a bitwise operation on 64-bit whole numbers. This is useful for working with values that store flags as bits, like permission integers.

## Syntax
```
$bitwise[Operation;A;(B)]
```

### Parameters
- `Operation` `(Type: Enum || Flag: Required)`: The operation to run:
  - `and`: The bits set in both `A` and `B`.
  - `or`: The bits set in `A`, `B` or both.
  - `xor`: The bits set in only one of `A` and `B`.
  - `not`: `A` with every bit flipped. `B` isn't used.
  - `andNot`: The bits set in `A` but not in `B`.
  - `shl`: `A` shifted left by `B` bits.
  - `shr`: `A` shifted right by `B` bits.
- `A` `(Type: Integer || Flag: Required)`: The first number.
- `B` `(Type: Integer || Flag: Vacantable)`: The second number, or the number of bits to shift by (`0` to `63`) for `shl` and `shr`. Required for every operation except `not`.

## Example
This example checks whether a permission integer includes the Manage Messages permission (bit 13), then adds it:
```
$nomention
$var[manageMessages;$bitwise[shl;1;13]]
$if[$bitwise[and;$message;$var[manageMessages]]!=0]
Permission integer $message includes Manage Messages.
$else
Permission integer $message doesn't include Manage Messages.
$endif
Adding it gives $bitwise[or;$message;$var[manageMessages]].
```

```discord yaml
- user_id: 390515191819010058
  username: Kuba
  color: "#E67E22"
  content: |
    !example 3072
- user_id: 1009018156494368798
  username: BDFD Support
  color: "#378afa"
  bot: true
  verified: true
  content: |
    Permission integer 3072 doesn't include Manage Messages.
    Adding it gives 11264.
```

```admonish info
Numbers are signed 64-bit integers, so results can be negative. For example, `$bitwise[not;0]` returns `-1` and `$bitwise[shl;1;63]` returns `-9223372036854775808`. `shr` keeps the sign, so `$bitwise[shr;-16;2]` returns `-4`.
```

```admonish tip
You can find the bit of every permission in the [Discord documentation](https://discord.com/developers/docs/topics/permissions#permissions-bitwise-permission-flags).
```

```admonish question title="What is this?"
How [`$var`](./var.md), [`$if`](./if.md), [`$else`](./else.md), [`$endif`](./endif.md) and [`$message`](./message.md) work?
```
