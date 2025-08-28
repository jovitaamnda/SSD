import { useState, useEffect, useRef } from 'react';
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

  useEffect(() => {
    console.log("📌 projectIds:", projectIds, "Type:", typeof projectIds);
    console.log("✅ Array.isArray(projectIds):", Array.isArray(projectIds));
  
    if (!Array.isArray(projectIds)) {
      console.error("❌ projectIds harus berupa array! Nilai:", projectIds);
      setError("Invalid projectIds format");
      setLoading(false);
      return;
    }
  
    if (projectIds.length === 0) {
      setLoading(false);
      return;
    }
  
    const isSameIds =
      previousProjectIds.current.length === projectIds.length &&
      previousProjectIds.current.every((id, idx) => id === projectIds[idx]);
  
    if (isSameIds && hasFetched.current) return;
  
    hasFetched.current = true;
    previousProjectIds.current = [...projectIds]; 
  
    const fetchProjects = async () => {
      try {
        setLoading(true);
        
        const requests = projectIds.map((id) => {
          const requestUrl = `${API_BASE_URL}/api/projects/project2?department_id=${id}`;
          console.log("🔍 Request URL:", requestUrl); // Cek URL request yang dikirim
          return axios.get(requestUrl);
        });

        const responses = await Promise.all(requests);
        
        const allData = responses.map(res => res.data.data).flat(); 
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
  }, [projectIds]);
  

  const formatProjects = (project) => {
    return project.map((project) => ({
      name: project.name,
      duration_days: project.duration_days,
      done_days: project.done_days,
      project_percentage: project.project_percentage
    }));
  };

  return { project, loading, error };
};

export default useFetchProjectTask;
