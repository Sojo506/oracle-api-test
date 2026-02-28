# Oracle Cloud + React (Empleados) — Full Stack (Opción A: Node.js)

Este proyecto incluye:
- **Backend**: Node.js + Express + `oracledb` (con soporte para **Oracle Cloud Wallet**)
- **Frontend**: React + Vite (muestra empleados en tabla, con buscador)

## Cómo correr (rápido)

### 1) Backend
```bash
cd backend
cp .env.example .env
# edita .env con tus credenciales y (si aplica) wallet
npm install
npm start
```

### 2) Frontend
En otra terminal:
```bash
cd frontend
npm install
npm run dev
```

Luego abre la URL que te da Vite (normalmente http://localhost:5173).

## Dónde cambiar la data (tu tabla real)
- Cambia la consulta SQL en: `backend/server.js` dentro del endpoint `/api/employees`.
- Si tu tabla no se llama `EMPLOYEES`, sustituye:
  - nombre de tabla
  - columnas seleccionadas
  - y los campos que se muestran en React (`frontend/src/App.jsx`)

## Oracle Cloud Wallet (ATP/ADW)
Coloca el wallet dentro de:
- `backend/wallet/`

y en `.env`:
- `DB_CONNECT_STRING=<alias_del_tnsnames.ora>` (ej: `mydb_high`)
- `WALLET_DIR=./wallet`
