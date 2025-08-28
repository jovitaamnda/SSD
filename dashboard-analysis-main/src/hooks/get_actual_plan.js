import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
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
  const previousProjectIds = useRef([]); // Simpan projectIds sebelumnya

  useEffect(() => {
    if (!projectIds || projectIds.length === 0) {
      setLoading(false);
      return;
    }

    // Cek apakah projectIds berubah
    const isSameIds =
      previousProjectIds.current.length === projectIds.length &&
      previousProjectIds.current.every((id, idx) => id === projectIds[idx]);

    if (isSameIds && hasFetched.current) return;

    hasFetched.current = true; // Tandai bahwa sudah fetch
    previousProjectIds.current = projectIds; // Simpan projectIds saat ini

    const fetchTasks = async () => {
      try {
        setLoading(true);
        console.log("Fetching tasks for projects:", projectIds);
        
        // const requests = projectIds.map((id) =>
        //   axios.get(`${API_BASE_URL}/api/projects/task`, {
        //     params: { project_id: id },
        //   })
        // );

        const requests = projectIds.map((id) =>
          axios.get(`${API_BASE_URL}/api/projects/task2`, {
            params: { project_id: id },
          })
        );

        const responses = await Promise.all(requests);

        const allTasks = responses
          .flatMap((res) => (res.status === 200 ? res.data.data || [] : []));

        setTasks(allTasks);

        // Hitung jumlah task berdasarkan status baru
        // const taskCount = {
        //     new: allTasks.filter((task) => task.id ).length,
        //     done: allTasks.filter((task) => task.done_time !== false).length, // Jika bukan false, masuk ke done
            
        //   };

        let totalNew = 0;
        let totalDone = 0;

        responses.forEach((res) => {
          if (res.status === 200 && res.data.data) {
            totalNew += res.data.data.totalProjectDurationHours || 0;
            totalDone += res.data.data.totalProjectDurationHoursdone || 0;
          }
        });

        const taskCount = {
          new: totalNew,  // Total durasi proyek
          done: totalDone, // Total durasi proyek selesai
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