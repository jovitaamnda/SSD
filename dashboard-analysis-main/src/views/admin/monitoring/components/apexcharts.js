import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import axios from 'axios'; // ⬅️ Tambahkan ini untuk memanggil API

const ApexChart = () => {
  const textColor = useColorModeValue('secondaryGray.900', 'white');

  // Hapus semua custom hooks yang lama
  // const { data: projectData, loading: projectLoading, error: projectError } = useFetchProjectData();
  // const { taskStats, loading: taskLoading, error: taskError } = useFetchProjectTask(projectIds);
  
  const [taskData, setTaskData] = useState(null); // ⬅️ State baru untuk data task
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔹 Fetch data dari backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects/robotic/plan');
        const { plan } = response.data; // ⬅️ Sesuaikan dengan struktur data backend
        
        // Logika sederhana untuk mendapatkan nilai dari plan
        // Contoh: jika plan adalah objek { status: 'ok', message: 'on track' }, 
        // Anda mungkin ingin menampilkan statusnya saja
        // Jika data API Anda adalah { new: 50, done: 30 }
        // const newTasks = plan.new;
        // const doneTasks = plan.done;
        
        // Asumsi data yang Anda butuhkan adalah { new: 50, done: 30 }
        // Ganti dengan logika yang sesuai dengan data Anda
        const newTasks = 50; // ⬅️ Ganti dengan nilai dari API yang sebenarnya
        const doneTasks = 30; // ⬅️ Ganti dengan nilai dari API yang sebenarnya
        
        setTaskData({ new: newTasks, done: doneTasks });
      } catch (err) {
        setError("Error fetching robotic data.");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const newTasks = taskData?.new || 0;
  const doneTasks = taskData?.done || 0;

  const state = {
    series: [
      {
        name: 'Plan',
        color: '#59B4C3',
        data: [newTasks], 
      },
      {
        name: 'Actual',
        color: '#74E291',
        data: [doneTasks], 
      },
    ],
    options: {
      chart: { type: 'bar', height: 350, stacked: false },
      stroke: { width: 1, colors: ['#fff'] },
      dataLabels: { formatter: (val) => `${val}` },
      plotOptions: { bar: { horizontal: false, columnWidth: '50%' } },
      xaxis: { categories: ['Project'] },
      fill: { opacity: 1 },
      yaxis: { labels: { formatter: (val) => `${val} Tasks` } },
      legend: { position: 'bottom' },
    },
  };

  return (
    <Card p="20px" align="center" direction="column" w="90%">
      <Flex justifyContent="space-between" alignItems="center" w="100%" mb="8px">
        <Text color={textColor} fontSize="md" fontWeight="600" mt="4px">
          Robotic Plan vs Actual
        </Text>
      </Flex>
      <Box 
        w="100%" 
        h="300px" 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        flexDirection="column"
      >
        {loading ? (
          <Text color={textColor}>Loading...</Text>
        ) : error ? (
          <Text color="red.500">Error: {error}</Text>
        ) : (
          <ReactApexChart
            options={state.options}
            series={state.series}
            type="bar"
            width="100%" 
            height="100%" 
          />
        )}
      </Box>
    </Card>
  );
};

export default ApexChart;