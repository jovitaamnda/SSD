import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import moment from 'moment';

const API_BASE_URL = process.env.REACT_APP_BASE_URL || "https://default-url.com";
const FETCH_INTERVAL = process.env.REACT_APP_FETCH_INTERVAL;

const useFetchProjectTask = (projectIds = []) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const prevProjectIds = useRef([]); // Simpan nilai projectIds sebelumnya

  useEffect(() => {
    if (!Array.isArray(projectIds) || projectIds.length === 0) {
      console.warn('⚠️ No project IDs provided, skipping fetch.');
      setLoading(false);
      return;
    }

    // Cek apakah projectIds berubah
    console.log('🔄 Previous Project IDs:', prevProjectIds.current);
    console.log('🆕 Current Project IDs:', projectIds);

    const isSameIds =
      prevProjectIds.current.length === projectIds.length &&
      prevProjectIds.current.every((id, idx) => id === projectIds[idx]);

    if (isSameIds) {
      console.log('🟡 No changes in project IDs, skipping fetch.');
      return;
    }

    prevProjectIds.current = [...projectIds]; // Simpan nilai terbaru

    console.log('🌐 Fetching project tasks for IDs:', projectIds);

    const fetchProjects = async () => {
      try {
        setLoading(true);

        // Fetch data untuk setiap project_id dalam array
        const requests = projectIds.map((id) =>
          axios.get(`${API_BASE_URL}/api/projects/task`, {
            params: { project_id: id },
          })
        );

        const responses = await Promise.all(requests);
        const allData = responses.map((res) => res.data.data).flat(); // Gabungkan semua data

        console.log('✅ API Response:', allData);

        setProjects(formatProjectsToGantt(allData));
      } catch (err) {
        console.error('⚠️ Error fetching project tasks:', err);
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

  const formatProjectsToGantt = (projects) => {
    return projects.map((project) => {
      console.log('📅 Raw Dates:', project.start_date, project.end_date);

      const startDate = project.start_date
        ? moment(project.start_date, 'DD/MM/YYYY HH:mm:ss').toDate()
        : new Date();

      const endDate = project.end_date
        ? moment(project.end_date, 'DD/MM/YYYY HH:mm:ss').toDate()
        : new Date();

      console.log('🎯 Parsed Dates:', startDate, endDate);

      return {
        id: project.id ? project.id.toString() : '0',
        name: project.name || 'Unnamed Task',
        start: startDate,
        end: endDate,
        progress: project.time_used || 0,
        type: project.type || 'task',
        project: project.project || null, 
        dependencies: project.dependencies ? project.dependencies.map((dep) => dep.toString()) : [],
        hideChildren: false,
        workers: project.workers?.filter(Boolean) || [],
        stage_id: project.stage_id || 'Unknown',
        budget: project.budget ? Number(project.budget).toLocaleString('id-ID') : '0',
        bill_amount: project.bill_amount,
        time_used: project.time_used,
        done_time: project.done_time
      };
    });
  };

  useEffect(() => {
    console.log('📝 Updated Projects:', projects);
  }, [projects]);

  return { projects, loading, error };
};

export default useFetchProjectTask;
