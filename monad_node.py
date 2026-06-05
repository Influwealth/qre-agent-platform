"""
qre-agent-platform — MONAD NODE_GAMMA: ICP Integration Gateway

This node manages all ICP canister interactions:
  - SovereignState  — global mesh state on ICP
  - IdentityVault   — student / user identity (privacy-first)
  - DataProvenance  — curriculum and content authenticity
  - CapsuleRouter   — capsule NFT routing and registry
  - AgentRegistry   — live agent roster on-chain

GVC (Greenville Coin) and GRN-USD stablecoins are deployed here.
Port: 4943 (dfx local replica)
"""

from __future__ import annotations

import logging
import time
import uuid
from dataclasses import dataclass, field
from typing import Any

log = logging.getLogger(__name__)

MONAD_VERSION = "3.7"
NODE_ID = "NODE_GAMMA"
ICP_PORT = 4943

CANISTERS = {
    "SovereignState": "global MONAD mesh state on ICP",
    "IdentityVault": "privacy-first student/user identity",
    "DataProvenance": "curriculum and content authenticity chain",
    "CapsuleRouter": "capsule NFT routing and 53-acre Greenville registry",
    "AgentRegistry": "live agent roster and capability index",
}

TOKEN_CANISTERS = {
    "GVC": {"file": "src/backend/greenville_coin.mo", "peg": "1 GVC = 1 USD", "cents": 100},
    "GRN_USD": {"file": "src/backend/grn_usd.mo", "peg": "1:1 USD", "collateral": "53-acre Greenville land"},
}


@dataclass
class NODE_GAMMA_Registration:
    service_id: str = "qre-agent-platform"
    node_id: str = NODE_ID
    port: int = ICP_PORT
    capabilities: list[str] = field(default_factory=lambda: [
        "icp_canister_calls",
        "identity_vault",
        "capsule_nft_registry",
        "token_mint_burn",
        "data_provenance",
        "agent_registry",
        "on_chain_governance",
    ])
    canisters: dict[str, str] = field(default_factory=lambda: CANISTERS)
    token_canisters: dict[str, dict] = field(default_factory=lambda: TOKEN_CANISTERS)
    monad_version: str = MONAD_VERSION
    registered_at: float = field(default_factory=time.time)
    trace_id: str = field(default_factory=lambda: str(uuid.uuid4()))

    def as_sap_headers(self) -> dict[str, str]:
        return {
            "x-sap-node-id": self.node_id,
            "x-sap-trace-id": self.trace_id,
            "x-sap-version": self.monad_version,
            "x-sap-capsule": f"gamma-{self.registered_at:.0f}",
        }

    def to_dict(self) -> dict[str, Any]:
        return {
            "service_id": self.service_id,
            "node_id": self.node_id,
            "port": self.port,
            "capabilities": self.capabilities,
            "canisters": self.canisters,
            "token_canisters": self.token_canisters,
            "monad_version": self.monad_version,
            "registered_at": self.registered_at,
            "trace_id": self.trace_id,
        }


class NODE_GAMMA_Handler:
    """NODE_GAMMA registration and health for qre-agent-platform."""

    def __init__(self):
        self.registration = NODE_GAMMA_Registration()
        self._active_canisters: list[str] = []

    def probe_canisters(self) -> dict[str, bool]:
        """Check which ICP canisters are reachable (dfx ping)."""
        results: dict[str, bool] = {}
        for name in CANISTERS:
            try:
                import subprocess
                out = subprocess.run(
                    ["dfx", "canister", "status", name.lower()],
                    capture_output=True, text=True, timeout=5,
                )
                results[name] = out.returncode == 0
            except Exception:
                results[name] = False
        self._active_canisters = [k for k, v in results.items() if v]
        return results

    def status(self) -> dict[str, Any]:
        return {
            "service_id": "qre-agent-platform",
            "node_id": NODE_ID,
            "monad_version": MONAD_VERSION,
            "port": ICP_PORT,
            "canisters_defined": list(CANISTERS.keys()),
            "canisters_active": self._active_canisters,
            "token_canisters": list(TOKEN_CANISTERS.keys()),
        }


_handler = NODE_GAMMA_Handler()


def get_handler() -> NODE_GAMMA_Handler:
    return _handler
