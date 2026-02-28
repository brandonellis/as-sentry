const API_BASE = '/api/patients';

function getHeaders() {
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };

  const csrfToken = document
    .querySelector('meta[name="csrf-token"]')
    ?.getAttribute('content');

  if (csrfToken) {
    headers['X-CSRF-TOKEN'] = csrfToken;
  }

  return headers;
}

async function handleResponse(res, fallbackMsg) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `${fallbackMsg}: ${res.status}`);
  }
  return res.json();
}

export async function fetchPatients(nctId) {
  const url = nctId ? `${API_BASE}?nct_id=${encodeURIComponent(nctId)}` : API_BASE;
  const res = await fetch(url, { headers: getHeaders() });
  const json = await handleResponse(res, 'Failed to fetch patients');
  return json.data;
}

export async function fetchPatient(id) {
  const res = await fetch(`${API_BASE}/${id}`, { headers: getHeaders() });
  const json = await handleResponse(res, 'Failed to fetch patient');
  return json.data;
}

export async function analyzePatient(id, nctId) {
  const res = await fetch(`${API_BASE}/${id}/analyze`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ nct_id: nctId || undefined }),
  });
  return handleResponse(res, 'Analysis failed');
}

export async function approvePatient(id, nctId) {
  const res = await fetch(`${API_BASE}/${id}/approve`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ nct_id: nctId || undefined }),
  });
  const json = await handleResponse(res, 'Approval failed');
  return json.data;
}
