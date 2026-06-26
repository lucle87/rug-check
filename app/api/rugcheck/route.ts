// Endpoint rug check on-chain, gate bang MPP.
// THU TU: doi tien (402) TRUOC, validate input SAU.

import { NextRequest } from "next/server";
import { Mppx, tempo } from "mppx/server";
import {
  IS_TESTNET,
  PAY_TOKEN,
  PRICE_AMOUNT,
  RECIPIENT_ADDRESS,
  MPP_SECRET_KEY,
  REALM_HOST,
} from "@/lib/config";
import { CHAINS } from "@/lib/chains";
import { rugCheck } from "@/lib/rugcheck";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const mppx = Mppx.create({
  methods: [
    tempo({
      currency: PAY_TOKEN,
      recipient: RECIPIENT_ADDRESS,
      testnet: IS_TESTNET,
    }),
  ],
  secretKey: MPP_SECRET_KEY,
  realm: REALM_HOST,
});

type Input = { token: string; chain: string; mode?: string };

async function readInput(request: NextRequest): Promise<Input> {
  try {
    const b = await request.clone().json();
    return {
      token: (b?.token || b?.address || "").toString().trim(),
      chain: (b?.chain || "").toString().trim().toLowerCase(),
      mode: b?.mode ? b.mode.toString().trim().toLowerCase() : undefined,
    };
  } catch {
    return { token: "", chain: "" };
  }
}

function validate(input: Input): string | null {
  if (!input.token) return "Missing 'token' (the token contract address).";
  if (!input.chain) {
    return "Missing 'chain'. One of: " + Object.keys(CHAINS).join(", ");
  }
  if (!CHAINS[input.chain]) {
    return (
      "Unknown chain '" + input.chain + "'. One of: " + Object.keys(CHAINS).join(", ")
    );
  }
  return null;
}

export async function POST(request: NextRequest) {
  const url = new URL(request.url);

  // ===== Preview (test, bo qua thanh toan) =====
  const previewKey = url.searchParams.get("preview");
  const PREVIEW_KEY = process.env.PREVIEW_KEY;
  const isPreview = Boolean(PREVIEW_KEY) && previewKey === PREVIEW_KEY;

  if (isPreview) {
    const input = await readInput(request);
    const err = validate(input);
    if (err) return Response.json({ error: err }, { status: 400 });
    try {
      const data = await rugCheck(input.token, input.chain, input.mode);
      return Response.json({ _preview: true, ...data });
    } catch (e: any) {
      return Response.json({ error: e?.message || "failed" }, { status: 502 });
    }
  }

  // ===== MPP: thu phi TRUOC (ep host = domain chinh) =====
  let reqForMpp: Request = request;
  try {
    const fixedUrl = new URL(request.url);
    fixedUrl.host = REALM_HOST;
    fixedUrl.protocol = "https:";
    const headers = new Headers(request.headers);
    headers.set("host", REALM_HOST);
    headers.set("x-forwarded-host", REALM_HOST);
    reqForMpp = new Request(fixedUrl.toString(), {
      method: request.method,
      headers,
      body: await request.clone().arrayBuffer(),
    });
  } catch {
    reqForMpp = request;
  }

  const paid = await mppx.tempo.charge({
    amount: PRICE_AMOUNT,
    recipient: RECIPIENT_ADDRESS,
  })(reqForMpp);

  if (paid.status === 402) {
    return paid.challenge;
  }

  // ===== Da tra tien -> validate + chay =====
  const input = await readInput(request);
  const err = validate(input);
  if (err) return Response.json({ error: err }, { status: 400 });

  try {
    const data = await rugCheck(input.token, input.chain, input.mode);
    return paid.withReceipt(Response.json(data));
  } catch (e: any) {
    return Response.json(
      { error: "Rug check failed: " + (e?.message || "unknown") },
      { status: 502 }
    );
  }
}
