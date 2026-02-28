const API_BASE = '/api/trials';

function getHeaders() {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

export async function fetchTrials() {
  const res = await fetch(API_BASE, { headers: getHeaders() });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Failed to fetch trials: ${res.status}`);
  }

  const json = await res.json();
  return json.data;
}
