import { getHeaders, handleResponse } from './api.utils';

const API_BASE = '/api/patients';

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
  const json = await handleResponse(res, 'Analysis failed');
  return json;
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
