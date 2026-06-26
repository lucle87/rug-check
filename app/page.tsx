import { PRICE, BASE_URL } from "@/lib/config";
import { CHAINS } from "@/lib/chains";

export default function Home() {
  const chains = Object.values(CHAINS);
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "48px 20px" }}>
      <h1 style={{ fontSize: 28, marginBottom: 6 }}>Rug Check</h1>
      <p style={{ color: "#9aa0aa", marginTop: 0 }}>
        On-chain token safety check for EVM meme coins. Give a token contract and chain, get a
        GO / CAUTION / DANGER verdict with reasons, read directly from on-chain state. Pay-per-call
        via MPP on Tempo. No API key, no signup.
      </p>

      <div style={{ background: "#16130f", border: "1px solid #2a2620", borderRadius: 14, padding: 20, marginTop: 24 }}>
        <h2 style={{ fontSize: 16, marginTop: 0 }}>For agents</h2>
        <p style={{ color: "#9aa0aa", fontSize: 14 }}>
          Discovery: <a href="/openapi.json" style={{ color: "#e0a44a" }}>{BASE_URL}/openapi.json</a>
          {"  ·  "}
          <a href="/llms.txt" style={{ color: "#e0a44a" }}>/llms.txt</a>
        </p>
        <pre style={{ background: "#0c0a08", border: "1px solid #2a2620", borderRadius: 10, padding: 14, overflowX: "auto", fontSize: 13 }}>{`POST ${BASE_URL}/api/rugcheck
Content-Type: application/json

{ "token": "0x...", "chain": "bnb" }

Price: ${PRICE} USD per call (paid via MPP on Tempo)`}</pre>
      </div>

      <div style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 16 }}>Chains</h2>
        <ul style={{ color: "#9aa0aa", fontSize: 14, lineHeight: 1.7, paddingLeft: 18 }}>
          {chains.map((c) => (
            <li key={c.code}>
              <b style={{ color: "#eee6da" }}>{c.code}</b> {c.label}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ color: "#9aa0aa", fontSize: 13, marginTop: 24 }}>
        On-chain heuristic only. A GO means no on-chain red flags were found, not that the token is
        safe. Does not detect honeypots or holder concentration. Never the sole basis for a trade.
      </p>
    </main>
  );
}
