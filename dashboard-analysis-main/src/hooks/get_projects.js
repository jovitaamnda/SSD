import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API_BASE_URL =
  process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

const FETCH_INTERVAL = process.env.REACT_APP_FETCH_INTERVAL;

const useFetchProjectTask = (projectIds) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [taskStats, setTaskStats] = useState({
    new: 0,
    inProgress: 0,
    done: 0,
  });

  const hasFetched = useRef(false); // Hindari infinite loop

  useEffect(() => {
    if (!projectIds || projectIds.length === 0) {
      setLoading(false);
      return;
    }

    if (hasFetched.current) return; // Cegah infinite loop
    hasFetched.current = true; // Tandai sudah fetch


    const fetchTasks = async () => {
      try {
        setLoading(true);
        console.log("Fetching tasks for projects:", projectIds);
        // Buat array permintaan API untuk setiap project_id
        const requests = projectIds.map((id) =>
          axios.get(`${API_BASE_URL}/api/projects/task`, {
            params: { project_id: id },
          })
        );

        // Eksekusi semua permintaan API secara paralel
        const responses = await Promise.all(requests);

        // Gabungkan semua data task dari kedua permintaan
        const allTasks = responses
          .flatMap((res) => (res.status === 200 ? res.data.data || [] : []));

        setTasks(allTasks);

        // Hitung jumlah task berdasarkan stage_id
        const taskCount = {
          new: allTasks.filter((task) => task.stage_id.toLowerCase() === 'new').length,
          inProgress: allTasks.filter((task) => task.stage_id.toLowerCase() === 'in progress').length,
          done: allTasks.filter((task) => task.stage_id.toLowerCase() === 'done').length,
        };
        console.log("Task Stats:", taskCount);
        setTaskStats(taskCount);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
    const interval = setInterval(() => {
      fetchTasks();
    }, FETCH_INTERVAL);

    return () => clearInterval(interval);
  }, [projectIds]);

  return { tasks, taskStats, loading, error };
};

export default useFetchProjectTask;
