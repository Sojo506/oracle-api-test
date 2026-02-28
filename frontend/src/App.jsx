import { useEffect, useMemo, useState } from 'react'
import { getEmployees } from './api'

/**
 * App.jsx
 * UI simple:
 * - Botón recargar
 * - Búsqueda por nombre/correo/job
 * - Tabla de empleados
 */
export default function App() {
  const [data, setData] = useState({ count: 0, rows: [] })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await getEmployees()
      setData(res)
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return data.rows

    return data.rows.filter((r) => {
      // estos nombres de campos vienen del backend (Oracle OUT_FORMAT_OBJECT)
      const fullName = `${r.FIRST_NAME ?? ''} ${r.LAST_NAME ?? ''}`.toLowerCase()
      const email = String(r.EMAIL ?? '').toLowerCase()
      const job = String(r.JOB_ID ?? '').toLowerCase()
      return fullName.includes(query) || email.includes(query) || job.includes(query)
    })
  }, [q, data.rows])

  return (
    <div className="container">
      <header className="header">
        <h1>Empleados (Oracle Cloud + React)</h1>
      </header>

      <section className="controls">
        <button onClick={load} disabled={loading}>
          {loading ? 'Cargando...' : 'Recargar'}
        </button>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por nombre, email o job..."
        />

        <div className="badge">
          Mostrando: <strong>{filtered.length}</strong> / {data.count}
        </div>
      </section>

      {error && (
        <div className="error">
          <strong>Error:</strong>
          <pre>{error}</pre>
          <div className="muted">
            Tip: revisa el backend (credenciales, wallet, connectString, y que exista EMPLOYEES).
          </div>
        </div>
      )}

      <section className="tableWrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Hire Date</th>
              <th>Job</th>
              <th>Salario</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.EMPLOYEE_ID}>
                <td>{r.EMPLOYEE_ID}</td>
                <td>{`${r.FIRST_NAME ?? ''} ${r.LAST_NAME ?? ''}`}</td>
                <td>{r.EMAIL}</td>
                <td>{r.PHONE_NUMBER}</td>
                <td>{r.HIRE_DATE}</td>
                <td>{r.JOB_ID}</td>
                <td>{r.SALARY}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" className="muted center">
                  No hay resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      <footer className="footer muted">
        Creado por Fabián Sojo - <a href="https://github.com/sojo506" target='_blanket'>Sojo506</a> <span>&</span> Sebastián López - <a href="https://github.com/sebaslolo" target='_blanket'>sebaslolo</a> &copy;{new Date().getFullYear()}
      </footer>
    </div>
  )
}
