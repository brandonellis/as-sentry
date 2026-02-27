const API_BASE = '/api/patients';

export async function fetchPatients() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error(`Failed to fetch patients: ${res.status}`);
  const json = await res.json();
  return json.data;
}

export async function fetchPatient(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch patient: ${res.status}`);
  const json = await res.json();
  return json.data;
}

export async function analyzePatient(id) {
  const res = await fetch(`${API_BASE}/${id}/analyze`, { method: 'POST' });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `Analysis failed: ${res.status}`);
  }
  return res.json();
}

export async function approvePatient(id) {
  const res = await fetch(`${API_BASE}/${id}/approve`, { method: 'POST' });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `Approval failed: ${res.status}`);
  }
  const json = await res.json();
  return json.data;
}
