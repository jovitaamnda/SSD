import React, { useState, useEffect } from 'react';
import { Gantt } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { Box, Spinner, Text } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import useFetchProjectData from 'hooks/useFetch_ProjectData';
import CustomTooltip from './CustomTooltip';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BASE_URL;

const GanttWithBudget = () => {
  const [queryParams] = useState({ department_id: 80 });
  const { projects, loading, error } = useFetchProjectData(queryParams);
  const [hoveredTask, setHoveredTask] = useState(null);
  const [tasks, setTasks] = useState([]);

  const formattedProjects = projects.map((project) => ({
    ...project,
    start: new Date(project.start),
    end: new Date(project.end),
  }));

  const fetchTasks = async (projectId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/projects/tasks?project_id=${projectId}`,
      );
      return response.data.data.map((task) => ({
        ...task,
        start: new Date(task.planned_date_begin),
        end: new Date(task.planned_date_end),
        type: 'task',
        progress: task.task_percentage,
        dependencies: [],
      }));
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      return [];
    }
  };

  const fetchSubtasks = async (taskId) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/projects/subtasks?parent_id=${taskId}`,
      );
      return response.data.data.map((subtask) => ({
        ...subtask,
        start: new Date(subtask.planned_date_begin),
        end: new Date(subtask.planned_date_end),
        type: 'subtask',
        progress: subtask.task_percentage,
        dependencies: [],
      }));
    } catch (err) {
      console.error('Failed to fetch subtasks:', err);
      return [];
    }
  };

  const handleExpanderClick = async (task) => {
    if (task.type === 'project') {
      const newTasks = await fetchTasks(task.id);
      setTasks((prevTasks) => [...prevTasks, ...newTasks]);
    } else if (task.type === 'task') {
      const newSubtasks = await fetchSubtasks(task.id);
      setTasks((prevTasks) => [...prevTasks, ...newSubtasks]);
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