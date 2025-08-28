import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;

const useFetchProjectTask = (queryParams = { project_id: 36 }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/api/projects/task`, {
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
      type: project.task,
      project: project.project,
      dependencies: [],
      workers: project.workers.map((worker) => worker.name), // Pastikan hanya mengambil nama pekerja
      total_tasks: project.total_tasks,
      stage_id: project.stage_id,
      budget: project.budget.toLocaleString('id-ID'),
    }));
  };

  return { projects, loading, error };
};

export default useFetchProjectTask;
