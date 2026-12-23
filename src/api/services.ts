import type { Service, ServiceDetails } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070/api/services';

async function request(url: string, signal: AbortSignal): Promise<Response> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Услуга не найдена.');
    }

    throw new Error('Произошла ошибка!');
  }

  return response;
}

export async function getServices(signal: AbortSignal): Promise<Service[]> {
  const response = await request(API_URL, signal);

  return response.json();
}

export async function getDetails(id: string, signal: AbortSignal): Promise<ServiceDetails> {
  const response = await request(`${API_URL}/${encodeURIComponent(id)}`, signal);

  return response.json();
}
