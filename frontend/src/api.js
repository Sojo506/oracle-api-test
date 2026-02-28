/**
 * api.js
 * Capa súper simple para llamar al backend.
 * En dev usamos proxy de Vite, así que solo llamamos /api/...
 */

export async function getEmployees() {
  const res = await fetch('/api/employees');
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Error llamando /api/employees');
  }
  return await res.json();
}
