import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;

const useFetchProjectData = (queryParams) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects/gantt/projects', { params: queryParams });
        setProjects(response.data);
      } catch (err) {
        setError(err.message || 'Error fetching project data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [queryParams]);

  return { projects, loading, error };
};

export default useFetchProjectData;