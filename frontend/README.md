# Frontend (React + Vite)

Este frontend consume el backend en `/api/employees`.

## 1) Instalar
```bash
cd frontend
npm install
```

## 2) Ejecutar
```bash
npm run dev
```

En dev, gracias al proxy de Vite, el frontend llama:
- `GET /api/employees` -> se redirige a `http://localhost:3001/api/employees`
