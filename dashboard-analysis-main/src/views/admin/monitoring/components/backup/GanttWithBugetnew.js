import React, { useState, useEffect } from 'react';
import { Gantt } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { Box, Spinner, Text } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import useFetchProjectData from 'hooks/useFetch_ProjectData';
import useFetchProjectTask from 'hooks/useFetch_ProjectTask';
import CustomTooltip from '../CustomTooltip';

const GanttWithBudget = () => {
  const [queryParams] = useState({ department_id: 80 });
  const { projects, loading, error } = useFetchProjectData(queryParams);
  const [hoveredTask, setHoveredTask] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const { projectTasks, taskLoading, taskError } =
    // useFetchProjectTask(selectedProjectId)
    useFetchProjectTask({ project_id: 36 });
  useEffect(() => {
    if (projectTasks > 0) {
      setTasks((prevTasks) => [...prevTasks, ...projectTasks]);
    }
  }, [projectTasks]);

  const formattedProjects = projects.map((project) => ({
    ...project,
    start: new Date(project.start),
    end: new Date(project.end),
  }));

  // const handleExpanderClick = (task) => {
  //   setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
  //   console.log('On expander click Id:' + task.id);
  // };
  const handleExpanderClick = (task) => {
    if (task.type === 'project') {
      console.log(`Fetching tasks for project_id: ${task.id}`);
      setSelectedProjectId(task.id); // Set project ID untuk memuat tasks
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
        {loading ? (
          <Spinner size="xl" />
        ) : error ? (
          <Text color="red.500">Error loading project data</Text>
        ) : (
          <>
            <Gantt
              tasks={[...formattedProjects, ...tasks]}
              TooltipContent={CustomTooltip}
              onMouseEnter={(task) => setHoveredTask(task)}
              onMouseLeave={() => setHoveredTask(null)}
              onExpanderClick={handleExpanderClick}
            />

            {hoveredTask && <CustomTooltip task={hoveredTask} />}
          </>
        )}
      </Box>
    </Card>
  );
};

export default GanttWithBudget;
