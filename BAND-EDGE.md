# 0.85 is still in the healthy band. 0.86 is not.

With a margin of `0`, the score starts at `50`. Participation from `0.40` through `0.85` adds `15`. Below `0.25` subtracts `15`. Above `0.95` subtracts `5`.

| Participation | Score |
| --- | --- |
| `0.24` | `35` |
| `0.25` | `50` |
| `0.85` | `65` |
| `0.86` | `50` |
| `0.95` | `50` |
| `0.96` | `45` |

A gap of `0` is not underwater. Underwater starts only when cost is strictly above value.

These numbers are arguments. This file does not call a blend contract.
