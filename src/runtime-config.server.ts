import type { AppConfig } from './app/core/services/config.service';

export function getRuntimeConfig(): AppConfig {
  return {
    apiUrl: process.env['API_URL'] ?? 'https://api.reservafast.com/api',
    mapboxToken: process.env['MAPBOX_TOKEN'] ?? 'pk.eyJ1IjoiaHVnbzA5bnAiLCJhIjoiY21pMXdhMzhpMWVkcTJqb3FkanhkN3BqMyJ9.jU-LYk6hLrkk-iB01eUBFg',
  };
}
