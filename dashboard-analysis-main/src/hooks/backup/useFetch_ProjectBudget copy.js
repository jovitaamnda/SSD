// hooks/useFetch_ProjectBudget.js
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;
const FETCH_INTERVAL = process.env.REACT_APP_FETCH_INTERVAL;

const useFetchBudget = (queryParams = {}) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBudgetStats = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/budget`, {
          params: queryParams,
        });
        setStats(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (Object.keys(queryParams).length > 0) {
      fetchBudgetStats();

      const interval = setInterval(() => {
        fetchBudgetStats();
      }, FETCH_INTERVAL);

      return () => clearInterval(interval);
    }
  }, [queryParams]);

  return { stats, loading, error };
};

export default useFetchBudget;
