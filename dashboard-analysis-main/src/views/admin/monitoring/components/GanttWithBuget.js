import React, { useState, useEffect } from 'react';
import { Gantt } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { Box, Button, Spinner, Text } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import useFetchProjectData from 'hooks/useFetch_ProjectData';
import useFetchProjectTask from 'hooks/useFetch_ProjectTask';
import CustomTooltip from './CustomTooltip';

const GanttWithBudget = () => {
  const [queryParams] = useState({ department_id: 80 });
  const { projects, loading: projectsLoading, error: projectsError } = useFetchProjectData(queryParams);
  const [tasks, setTasks] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const { projectTasks, loading: taskLoading, error: taskError } = useFetchProjectTask({ project_id: selectedProjectId });

  const [showGantt, setShowGantt] = useState(true);

  // Perbarui daftar tugas saat data tugas dari API dimuat
  useEffect(() => {
    if (projectTasks && projectTasks.length > 0) {
      // Menambahkan tugas ke daftar, tapi pastikan tidak ada duplikat
      const newTasks = projectTasks.map(task => ({
        ...task,
        start: new Date(task.start),
        end: new Date(task.end),
        progress: task.progress || 0,
      }));
      setTasks(prevTasks => {
        const existingTaskIds = new Set(prevTasks.map(t => t.id));
        const filteredNewTasks = newTasks.filter(t => !existingTaskIds.has(t.id));
        return [...prevTasks, ...filteredNewTasks];
      });
    }
  }, [projectTasks]);

  const formattedProjects = projects && projects.length > 0 ? projects.map((project) => ({
    ...project,
    start: new Date(project.start),
    end: new Date(project.end),
    progress: project.progress || 0,
    name: `${project.name} (${project.progress}%)`,
  })) : [];

  const handleExpanderClick = (task) => {
    if (task.type === 'project') {
      setSelectedProjectId(task.id);
    }
  };

  return (
    <Card
      justifyContent="center"
      align="center"
      direction="column"
      w="100%"
      mb="0px"
    >
      <Box minH="260px" minW="100%" mt="1%">
        <Button
          onClick={() => setShowGantt(!showGantt)}
          mb={4}
          colorScheme="blue"
        >
          {showGantt ? 'Hide Chart' : 'Show Chart'}
        </Button>
        {projectsLoading || taskLoading ? (
          <Spinner size="xl" />
        ) : projectsError || taskError ? (
          <Text color="red.500">Error: {projectsError || taskError}</Text>
        ) : formattedProjects.length === 0 && tasks.length === 0 ? (
          <Text>Tidak ada data proyek atau tugas</Text>
        ) : (
          showGantt && (
            <Gantt
              tasks={[...formattedProjects, ...tasks]}
              TooltipContent={CustomTooltip}
              onExpanderClick={handleExpanderClick}
            />
          )
        )}
      </Box>
    </Card>
  );
};

export default GanttWithBudget;