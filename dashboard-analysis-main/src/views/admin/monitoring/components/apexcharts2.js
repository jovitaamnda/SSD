import React, { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import useFetchProjectTask from 'hooks/get_actual_plan';
import useFetchProjectData from 'hooks/useFetch_ProjectData';

const ApexChart = () => {
  const textColor = useColorModeValue('secondaryGray.900', 'white');

  // Mengambil data proyek
  const { data: projectData, loading: projectLoading, error: projectError } = useFetchProjectData();

// Debugging: Cek data yang diterima dari API
console.log('Project Data:', projectData);
console.log('Loading Project Data:', projectLoading);
console.log('Error in Project Data:', projectError);

// Mendapatkan ID proyek dari data yang diterima



const [projectIds, setProjectIds] = useState([]);

useEffect(() => {
  if (projectData) {
    console.log('Received Project Data:', projectData); // Periksa seluruh data yang diterima
    const projectIds = projectData.map((project) => project.id);
    console.log('Project IDs:', projectIds); // Periksa ID proyek yang dihasilkan
  }
}, [projectData]);





  // Mengambil statistik task berdasarkan ID proyek dinamis
  const { taskStats, loading: taskLoading, error: taskError } = useFetchProjectTask(projectIds);

  const newTasks = taskStats?.new || 0;
  const doneTasks = taskStats?.done || 0;

  const [state, setState] = useState({
    series: [
      {
        name: 'Plan',
        color: '#59B4C3',
        data: [0], // Default 0, nanti di-update di useEffect
      },
      {
        name: 'Actual',
        color: '#74E291',
        data: [0], // Default 0, nanti di-update di useEffect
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
  });

  // 🔹 Update state setelah taskStats berubah
  useEffect(() => {
    setState((prevState) => ({
      ...prevState,
      series: [
        { name: 'Plan', color: '#59B4C3', data: [newTasks] },
        { name: 'Actual', color: '#74E291', data: [doneTasks] },
      ],
    }));
  }, [newTasks, doneTasks]);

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
        {projectLoading ? (
          <Text color={textColor}>Loading project data...</Text>
        ) : projectError ? (
          <Text color="red.500">Error: {projectError}</Text>
        ) : taskLoading ? (
          <Text color={textColor}>Loading task data...</Text>
        ) : taskError ? (
          <Text color="red.500">Error: {taskError}</Text>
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