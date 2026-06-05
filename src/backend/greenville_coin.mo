// Greenville Coin — USD-pegged stablecoin on ICP
// Part of the WealthBridge three-tier token system (Tier 2)
// Canister: greenville_coin
// Symbol: GVC
// Peg: 1 GVC = 1 USD

import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Nat "mo:base/Nat";
import Text "mo:base/Text";
import Time "mo:base/Time";
import Result "mo:base/Result";

actor GreenvilleCoin {

  // Ledger: Principal → balance in GVC (stored as cents to avoid float issues)
  private var balances : HashMap.HashMap<Principal, Nat> = HashMap.HashMap(16, Principal.equal, Principal.hash);
  private var totalSupply : Nat = 0;
  private var owner : Principal = Principal.fromText("aaaaa-aa");  // Set on deploy

  // GVC metadata
  public query func name() : async Text { "Greenville Coin" };
  public query func symbol() : async Text { "GVC" };
  public query func decimals() : async Nat { 2 };  // 2 decimal places (cents)
  public query func totalSupply_() : async Nat { totalSupply };

  // Balance query
  public query func balanceOf(account : Principal) : async Nat {
    switch (balances.get(account)) {
      case (?bal) { bal };
      case null { 0 };
    }
  };

  // Transfer GVC between principals
  public shared(msg) func transfer(to : Principal, amount : Nat) : async Result.Result<Text, Text> {
    let from = msg.caller;
    let fromBalance = switch (balances.get(from)) {
      case (?bal) { bal };
      case null { 0 };
    };

    if (fromBalance < amount) {
      return #err("Insufficient balance: have " # Nat.toText(fromBalance) # " GVC cents, need " # Nat.toText(amount));
    };

    balances.put(from, fromBalance - amount);
    let toBalance = switch (balances.get(to)) {
      case (?bal) { bal };
      case null { 0 };
    };
    balances.put(to, toBalance + amount);

    #ok("Transfer complete: " # Nat.toText(amount) # " GVC cents from " # Principal.toText(from) # " to " # Principal.toText(to))
  };

  // Mint new GVC (owner only — called by bridge when USD is deposited)
  public shared(msg) func mint(to : Principal, amount : Nat) : async Result.Result<Text, Text> {
    if (msg.caller != owner) {
      return #err("Only owner can mint");
    };
    let toBalance = switch (balances.get(to)) {
      case (?bal) { bal };
      case null { 0 };
    };
    balances.put(to, toBalance + amount);
    totalSupply += amount;
    #ok("Minted " # Nat.toText(amount) # " GVC cents to " # Principal.toText(to))
  };

  // Burn GVC (owner only — called by bridge when GVC is redeemed for USD)
  public shared(msg) func burn(from : Principal, amount : Nat) : async Result.Result<Text, Text> {
    if (msg.caller != owner) {
      return #err("Only owner can burn");
    };
    let fromBalance = switch (balances.get(from)) {
      case (?bal) { bal };
      case null { 0 };
    };
    if (fromBalance < amount) {
      return #err("Insufficient balance to burn");
    };
    balances.put(from, fromBalance - amount);
    totalSupply -= amount;
    #ok("Burned " # Nat.toText(amount) # " GVC cents from " # Principal.toText(from))
  };

  // Bridge entry: convert Tier 1 tokens (EBTK) to Tier 2 (GVC)
  // Rate: 100 EBTK = 1 GVC = 100 GVC cents
  // Called by the token-gateway TypeScript service
  public shared(msg) func bridgeFromTier1(to : Principal, ebtkAmount : Nat) : async Result.Result<Text, Text> {
    if (msg.caller != owner) {
      return #err("Only bridge operator can call bridgeFromTier1");
    };
    let gvcCents = ebtkAmount; // 1 EBTK = 1 GVC cent = $0.01 USD
    let toBalance = switch (balances.get(to)) {
      case (?bal) { bal };
      case null { 0 };
    };
    balances.put(to, toBalance + gvcCents);
    totalSupply += gvcCents;
    #ok("Bridge: " # Nat.toText(ebtkAmount) # " EBTK → " # Nat.toText(gvcCents) # " GVC cents to " # Principal.toText(to))
  };

  // Set owner (can only be called once, on first deploy)
  public shared(msg) func setOwner(newOwner : Principal) : async Result.Result<Text, Text> {
    if (owner != Principal.fromText("aaaaa-aa")) {
      return #err("Owner already set");
    };
    owner := newOwner;
    #ok("Owner set to " # Principal.toText(newOwner))
  };
};
