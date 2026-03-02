import { getHeaders, handleResponse } from './api.utils';

const API_BASE = '/api/trials';

export async function fetchTrials() {
  const res = await fetch(API_BASE, { headers: getHeaders() });
  const json = await handleResponse(res, 'Failed to fetch trials');
  return json.data;
}
