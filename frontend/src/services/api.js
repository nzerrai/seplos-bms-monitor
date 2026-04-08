import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8082/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bmsApi = {
  // Récupère les dernières données
  getLatestData: (deviceId = 'SEPLOS-001') =>
    api.get(`/bms/latest/${deviceId}`),

  // Récupère toutes les données d'un device
  getAllDataByDevice: (deviceId = 'SEPLOS-001') =>
    api.get(`/bms/device/${deviceId}`),

  // Récupère les données dans une plage de dates
  getDataBetween: (deviceId, start, end) =>
    api.get(`/bms/device/${deviceId}/range`, {
      params: { start, end },
    }),

  // Récupère les données avec alarmes
  getDataWithAlarms: () =>
    api.get('/bms/alarms'),

  // Récupère les données récentes
  getRecentData: (hours = 24) =>
    api.get('/bms/recent', {
      params: { hours },
    }),

  // Compte les enregistrements
  countData: (deviceId = 'SEPLOS-001') =>
    api.get(`/bms/count/${deviceId}`),

  // Vérifie le statut du système (données disponibles, connexion MQTT)
  getStatus: () =>
    api.get('/bms/status'),
};

export default api;
