import { useState, useEffect } from 'react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8082/api/bms';

/**
 * Hook pour récupérer les données BMS avec le nouveau modèle
 */
export const useBmsSnapshot = (deviceId = 'SEPLOS-001', refreshInterval = 2000) => {
  const [snapshot, setSnapshot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSnapshot = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/latest/${deviceId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setSnapshot(data);
        setError(null);
      } catch (err) {
        console.error('Erreur lors de la récupération du snapshot:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSnapshot();
    
    const interval = setInterval(fetchSnapshot, refreshInterval);
    
    return () => clearInterval(interval);
  }, [deviceId, refreshInterval]);

  return { snapshot, loading, error };
};

/**
 * Hook pour récupérer uniquement le résumé
 */
export const useBmsSummary = (deviceId = 'SEPLOS-001', refreshInterval = 2000) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/summary/${deviceId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setSummary(data);
        setError(null);
      } catch (err) {
        console.error('Erreur lors de la récupération du résumé:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
    
    const interval = setInterval(fetchSummary, refreshInterval);
    
    return () => clearInterval(interval);
  }, [deviceId, refreshInterval]);

  return { summary, loading, error };
};

/**
 * Hook pour récupérer une section spécifique
 */
export const useBmsSection = (section, deviceId = 'SEPLOS-001', refreshInterval = 5000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/${section}/${deviceId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        console.error(`Erreur lors de la récupération de ${section}:`, err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    const interval = setInterval(fetchData, refreshInterval);
    
    return () => clearInterval(interval);
  }, [section, deviceId, refreshInterval]);

  return { data, loading, error };
};
