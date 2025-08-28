import { useState, useEffect, useRef,useMemo } from 'react';
import axios from 'axios';


const API_BASE_URL = process.env.REACT_APP_BASE_URL;
const FETCH_INTERVAL = process.env.REACT_APP_FETCH_INTERVAL;

const useFetchProjectTask = (projectIds = []) => { 
  const [project, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const prevQueryParams = useRef(null);

  const hasFetched = useRef(false); 
  const previousProjectIds = useRef([]); 
  const stableProjectIds = useMemo(() => projectIds, [JSON.stringify(projectIds)]);

  useEffect(() => {
    if (!Array.isArray(stableProjectIds) || stableProjectIds.length === 0) {
      setLoading(false);
      return;
    }
  
    const isSameIds =
      previousProjectIds.current.length === stableProjectIds.length &&
      previousProjectIds.current.every((id, idx) => id === stableProjectIds[idx]);
  
    if (isSameIds && hasFetched.current) return;
  
    hasFetched.current = true;
    previousProjectIds.current = [...stableProjectIds];
  
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const requests = stableProjectIds.map((id) =>
          axios.get(`${API_BASE_URL}/api/projects/task3?project_id=${id}`)
        );
        const responses = await Promise.all(requests);
        const allData = responses.map((res) => res.data.data).flat();
        setProjects(formatProjects(allData));
      } catch (err) {
        console.error("⚠️ Error fetching project tasks:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  
    fetchProjects();
    const interval = setInterval(() => {
      fetchProjects();
    }, FETCH_INTERVAL);

    return () => clearInterval(interval);
  }, [stableProjectIds]); 
  

  const formatProjects = (project) => {
    return project.map((project) => ({
      worker_name: project.name || 'Unknown Project',
      id: project.project_id ? project.project_id.toString() : 'N/A',
      name: project.project_name || 'Unknown Project',
      total_tasks: project.total_tasks || 0,
      total_task_done: project.total_task_done || 0,
      done_time: project.done_time  
    }));
  };

  return { project, loading, error };
};

export default useFetchProjectTask;
