# Backend (Node.js + Express + Oracle)

Este backend expone una API REST para consultar empleados desde un esquema Oracle (idealmente Oracle Cloud con Wallet).

## 1) Requisitos
- Node.js 18+ (recomendado)
- Wallet de Oracle Cloud (si usas ATP/ADW)

## 2) Instalación
```bash
cd backend
npm install
```

## 3) Configuración
1. Copia `.env.example` a `.env`
2. Llena `DB_USER`, `DB_PASSWORD`
3. Si usas Oracle Cloud (ATP/ADW):
   - Crea la carpeta `backend/wallet/` y pon dentro los archivos del wallet:
     - `tnsnames.ora`, `sqlnet.ora`, `cwallet.sso`, etc.
   - En `.env` pon:
     - `DB_CONNECT_STRING=tu_alias_tns` (ej: `mydb_high`)
     - `WALLET_DIR=./wallet`

## 4) Ejecutar
```bash
npm start
```

API:
- `GET http://localhost:3001/api/employees`  -> lista empleados
- `GET http://localhost:3001/api/health`     -> healthcheck
