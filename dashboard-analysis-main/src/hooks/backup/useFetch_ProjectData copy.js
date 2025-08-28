import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;

const useFetchProjectData = (queryParams = { department_id: 80 }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/projects`, {
          params: queryParams, // Kirim query parameter
        });

        if (response.data.code === 200) {
          const formattedTasks = formatProjectsToGantt(response.data.data);
          setProjects(formattedTasks);
        } else {
          setError('Failed to fetch project data');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [queryParams]); // Jalankan ulang fetch jika query berubah

  // Format data agar sesuai dengan Gantt Chart
  const formatProjectsToGantt = (projects) => {
    return projects.map((project) => ({
      id: project.id.toString(),
      name: project.name,
      start: new Date(project.start_date),
      end: new Date(project.end_date),
      progress: project.progress || 0,
      type: 'project',
      dependencies: [],
      hideChildren: false,
      analytic_account: project.analytic_account,
      project_manager: project.project_manager,
      workers: project.workers.map((worker) => worker.name), // Pastikan hanya mengambil nama pekerja
      total_tasks: project.total_tasks,
      budget: project.budget.toLocaleString('id-ID'),
      budget_used: project.budget_used.toLocaleString('id-ID'),
      budget_remaining: project.budget_remaining.toLocaleString('id-ID'),
    }));
  };

  return { projects, loading, error };
};

export default useFetchProjectData;
