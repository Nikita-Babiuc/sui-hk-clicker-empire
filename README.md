# Clicker Contracts — Local Run Instructions

This repo contains the Move contracts and a full-stack example (backend + Next.js frontend).

Prerequisites
- Node.js (LTS) and npm or nvm-windows
- (Optional) Sui CLI for Move builds: https://github.com/MystenLabs/sui

Backend
1. Install dependencies:
```powershell
cd clicker_contracts/backend
npm install
```
2. Generate an admin key (optional):
```powershell
npm run gen-admin-key
```
This writes `ADMIN_PRIVATE_KEY` to `clicker_contracts/backend/.env`.
3. Edit `clicker_contracts/backend/.env` and set `SUI_RPC` and `PACKAGE_ID`.
4. Run backend in dev:
```powershell
npm run dev
```

Frontend
1. Install dependencies and start:
```powershell
cd clicker_contracts/frontend
npm install
npm run dev
```
2. Open http://localhost:3001

If `ADMIN_PRIVATE_KEY` is not set the backend will stub Sui calls for local testing.
