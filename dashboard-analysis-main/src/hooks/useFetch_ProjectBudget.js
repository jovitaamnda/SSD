import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetchBudget = (queryParams = {}) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBudgetStats = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/projects/budget', {
          params: queryParams,
        });
        setStats(response.data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBudgetStats();
    
  }, [queryParams]);

  return { stats, loading, error };
};

export default useFetchBudget;