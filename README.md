# Rug Check - on-chain token safety for EVM meme coins (MPP service)

Agent gui dia chi token + chain -> server doc thang on-chain bang viem -> tra ve
GO / CAUTION / DANGER kem ly do. Tra phi per-call qua MPP tren Tempo (USDC.e).
Doc on-chain free, khong indexer, khong API tra phi.

## Vi sao lam cai nay
CoinGecko cho gia, khong cho biet token co phai bay khong. Meme moi ra chua duoc
index va chua ai vet. Rug Check doc contract on-chain va flag cac dau hieu nguy hiem
co cau truc ma agent nen thay truoc khi mua.

## Check duoc (RPC thuan)
- ERC-20 hop le khong
- Owner da renounce chua, hay con quyen
- Proxy nang cap duoc (EIP-1967): logic doi duoc sau deploy
- Bytecode co ham mint khong
- LP tren cap chinh (token/native) co burn khong

## KHONG check duoc (ghi ro trong disclaimer)
- Honeypot / ban duoc khong (can simulation)
- Phan bo holder (can indexer)
- Khoa thanh khoan o locker ben thu ba
- Y dinh doi ngu
=> "GO" nghia la khong thay co dau hieu xau on-chain trong cac check da lam, KHONG
   phai "an toan".

## Chains (them chain = them 1 entry trong lib/chains.ts)
- eth: Ethereum
- bnb: BNB Chain
- base: Base

## Endpoint
POST /api/rugcheck
body: { "token": "0x...", "chain": "bnb" }

## Chay local
```
npm install
copy .env.example .env   (RECIPIENT ca 2 dong, CONTACT_EMAIL, PREVIEW_KEY)
npm run dev
```

## Test khong can tra tien (preview)
```
$body = '{"token":"0x...","chain":"bnb"}'
Invoke-RestMethod -Uri "http://localhost:3000/api/rugcheck?preview=KEY" -Method Post -ContentType "application/json" -Body $body | ConvertTo-Json -Depth 8
```
XOA PREVIEW_KEY tren production.

## Deploy + dang ky
1. Push GitHub -> import Vercel -> ENV: RECIPIENT ca 2 dong, TEMPO_NETWORK=mainnet,
   PAY_TOKEN (USDC.e), BASE_URL = domain chinh (khong dau / cuoi), MPP_SECRET_KEY,
   CONTACT_EMAIL, KHONG dat PREVIEW_KEY. (RPC override tuy chon neu public bi rate limit.)
2. Redeploy bo tick build cache de realm = domain chinh.
3. Validate: npx -y agentcash check "https://<domain>/api/rugcheck"
4. Dang ky: mppscan.com/register.

## Luu y thang than
- mppx GHIM 0.7.0 (KHONG dung latest, tranh lo build).
- Public RPC co the rate limit. Volume that thi nen dat RPC rieng qua *_RPC_URL.
- Factory/WNATIVE moi chain co the can chinh; LP check la best-effort, sai dia chi
  thi chi bo qua phan LP chu khong vo service.
- Khong phai cong cu quyet dinh giao dich. Co disclaimer. Khong hua "an toan".
