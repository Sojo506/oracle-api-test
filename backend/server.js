/**
 * server.js
 * API REST mínima para consultar empleados desde Oracle y consumirlo desde React.
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getConnection } = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

/**
 * Healthcheck simple para confirmar que el servidor está arriba.
 */
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'API up', time: new Date().toISOString() });
});

/**
 * GET /api/employees
 * Consulta empleados.
 *
 * ✅ IMPORTANTE:
 * - Cambia esta consulta a TU tabla real si no estás usando el schema HR.
 * - Por default usamos la tabla EMPLOYEES (schema HR), muy común en ejemplos.
 */
app.get('/api/employees', async (req, res) => {
  let conn;

  try {
    conn = await getConnection();

    // Consulta ejemplo (schema HR). Ajusta columnas según tu tabla.
    const sql = `
      SELECT
        EMPLOYEE_ID,
        FIRST_NAME,
        LAST_NAME,
        EMAIL,
        PHONE_NUMBER,
        HIRE_DATE,
        JOB_ID,
        SALARY
      FROM HR.EMPLOYEES
      ORDER BY EMPLOYEE_ID
    `;

    // outFormat OBJECT hace que rows sea [{EMPLOYEE_ID:..., FIRST_NAME:...}, ...]
    const result = await conn.execute(sql, [], { outFormat: require('oracledb').OUT_FORMAT_OBJECT });

    res.json({
      count: result.rows.length,
      rows: result.rows
    });

  } catch (error) {
    console.error('Error /api/employees:', error);
    res.status(500).json({
      ok: false,
      message: 'Error consultando empleados',
      hint: 'Revisa credenciales, connectString, wallet, y que exista la tabla EMPLOYEES en tu esquema.',
      error: String(error)
    });

  } finally {
    // Cierra conexión si se abrió
    try {
      if (conn) await conn.close();
    } catch (e) {
      console.error('Error cerrando conexión:', e);
    }
  }
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
