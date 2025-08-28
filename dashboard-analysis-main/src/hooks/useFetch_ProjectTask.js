import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;

const useFetchProjectTask = (queryParams) => {
  const [projectTasks, setProjectTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!queryParams.project_id) {
      return;
    }
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/projects/gantt/tasks', { params: queryParams });
        setProjectTasks(response.data);
      } catch (err) {
        setError(err.message || 'Error fetching project tasks');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [queryParams.project_id]);

  return { projectTasks, loading, error };
};

export default useFetchProjectTask;