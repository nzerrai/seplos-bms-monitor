import { useState, useEffect } from 'react';
import { bmsApi } from '../services/api';
import websocketService from '../services/websocket';

export const useBmsData = (deviceId = 'SEPLOS-001') => {
  const [bmsData, setBmsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Charge les données initiales
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const response = await bmsApi.getLatestData(deviceId);
        setBmsData(response.data);
        setError(null);
      } catch (err) {
        console.error('Erreur lors du chargement des données:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();

    // Se connecte au WebSocket pour les mises à jour en temps réel
    const handleWebSocketMessage = (data) => {
      if (data.deviceId === deviceId) {
        setBmsData(data);
        setConnected(true);
      }
    };

    websocketService.connect(handleWebSocketMessage, deviceId);

    // Nettoyage lors du démontage du composant
    return () => {
      websocketService.disconnect();
    };
  }, [deviceId]);

  return { bmsData, loading, error, connected };
};

export default useBmsData;
