import { useState, useEffect, useCallback, useRef } from 'react';
import { bmsApi } from '../services/api';

/**
 * Hook pour charger les données BMS avec rafraîchissement périodique configurable
 * Gère également l'état "pas de données" quand la connexion MQTT échoue
 * @param {string} deviceId - ID du device
 * @param {number} refreshInterval - Intervalle de rafraîchissement en millisecondes (défaut: 5000ms = 5s)
 * @param {boolean} autoRefresh - Active/désactive le rafraîchissement automatique (défaut: true)
 */
export const useBmsDataWithRefresh = (deviceId = 'SEPLOS-001', refreshInterval = 5000, autoRefresh = true) => {
  const [bmsData, setBmsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connected, setConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [systemStatus, setSystemStatus] = useState({
    hasData: false,
    totalSnapshots: 0,
    message: 'Vérification du statut...'
  });
  const intervalRef = useRef(null);

  // Fonction pour vérifier le statut du système
  const checkStatus = useCallback(async () => {
    try {
      const response = await bmsApi.getStatus();
      if (response.data) {
        setSystemStatus(response.data);
      }
    } catch (err) {
      console.error('Erreur lors de la vérification du statut:', err);
      setSystemStatus({
        hasData: false,
        totalSnapshots: 0,
        message: 'Impossible de contacter le serveur'
      });
    }
  }, []);

  // Fonction pour charger les données
  const fetchData = useCallback(async () => {
    try {
      // D'abord vérifier le statut
      await checkStatus();

      const response = await bmsApi.getLatestData(deviceId);
      if (response.data) {
        setBmsData(response.data);
        setError(null);
        setConnected(true);
        setLastUpdate(new Date());
      } else {
        // Pas de données mais pas d'erreur
        setBmsData(null);
        setConnected(false);
      }
    } catch (err) {
      console.error('Erreur lors du chargement des données:', err);
      // Si erreur 404 ou pas de données, ne pas considérer comme erreur critique
      if (err.response?.status === 404) {
        setBmsData(null);
        setError(null);
        setConnected(false);
      } else {
        setError(err.message);
        setConnected(false);
      }
    } finally {
      setLoading(false);
    }
  }, [deviceId, checkStatus]);

  // Charge les données initiales
  useEffect(() => {
    setLoading(true);
    fetchData();
  }, [fetchData]);

  // Gestion du rafraîchissement automatique
  useEffect(() => {
    // Nettoyer l'intervalle précédent
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Créer un nouveau rafraîchissement si activé
    if (autoRefresh && refreshInterval > 0) {
      intervalRef.current = setInterval(() => {
        fetchData();
      }, refreshInterval);
    }

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [autoRefresh, refreshInterval, fetchData]);

  // Fonction pour forcer un rafraîchissement manuel
  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    bmsData,
    loading,
    error,
    connected,
    lastUpdate,
    systemStatus, // Statut du système (hasData, totalSnapshots, message)
    refresh, // Fonction pour rafraîchir manuellement
  };
};

export default useBmsDataWithRefresh;
