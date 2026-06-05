# Greenville Coin (GVC) — ICP Canister

## Overview
Greenville Coin is a USD-pegged stablecoin deployed on the Internet Computer Protocol (ICP).
It forms Tier 2 of the WealthBridge three-tier token system.

## Token Properties
| Property | Value |
|----------|-------|
| Name | Greenville Coin |
| Symbol | GVC |
| Decimals | 2 (stored as cents) |
| Peg | 1 GVC = 1 USD |
| Runtime | ICP Motoko canister |
| Network | ICP mainnet / local dfx replica |

## Three-Tier Token System

```
Tier 1: EBTK (East Flatbush Token)      ←→  In-game / Roblox
   ↕ Bridge (100 EBTK = 1 GVC = $1)
Tier 2: GVC (Greenville Coin, ICP)      ←→  USD-pegged settlement
   ↕ Bridge (service allocation)
Tier 3: WBST (WealthBridge Service Token) ←→  Capsule execution units
```

## Canister Interface
- `balanceOf(account)` — Query GVC balance
- `transfer(to, amount)` — Transfer GVC between principals
- `mint(to, amount)` — Mint new GVC (owner/bridge only)
- `burn(from, amount)` — Burn GVC for USD redemption
- `bridgeFromTier1(to, ebtkAmount)` — Convert Tier 1 EBTK to GVC

## Deployment
```bash
# Local development
dfx start --background
dfx deploy greenville_coin

# Set the bridge operator as owner
dfx canister call greenville_coin setOwner "(principal \"$(dfx identity get-principal)\")"

# Mint test GVC
dfx canister call greenville_coin mint "(principal \"$(dfx identity get-principal)\", 10000)"
```

## Integration with Token Gateway
The TypeScript `token-gateway.ts` in `sovereign-stack/wealthbridge-os/capsules/` calls this canister via `@dfinity/agent`:
```typescript
import { Actor, HttpAgent } from "@dfinity/agent";
// agent-js call to greenville_coin.bridgeFromTier1(principal, amount)
```
