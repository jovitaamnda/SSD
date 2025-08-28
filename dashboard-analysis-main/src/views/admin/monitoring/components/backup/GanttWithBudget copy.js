import React from 'react';
import { Gantt, Task } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { Box } from '@chakra-ui/react';
import Card from 'components/card/Card.js';

// Custom Tooltip Component
const CustomTooltip = ({ task }) => {
  const durationInDays = Math.ceil(
    (task.end.getTime() - task.start.getTime()) / (1000 * 60 * 60 * 24),
  );
  return (
    <div
      style={{
        background: 'white',
        padding: '10px',
        border: '1px solid black',
        borderRadius: '5px',
        fontSize: '12px',
      }}
    >
      <strong>{task.name}</strong>
      <br />
      <b>Duration:</b> {durationInDays} day(s) {/* Menampilkan durasi */}
      <br />
      <b>Progress:</b> {task.progress}%
      <br />
      <b>Budget:</b> {task.budget || 'Not available'}
    </div>
  );
};

// Task Data
const tasks = [
  {
    id: '1',
    name: 'Dashboard',
    start: new Date(2025, 0, 1),
    end: new Date(2025, 0, 5),
    progress: 50,
    budget: 'Rp.5000',
    type: 'project',
    dependencies: [],
  },
  {
    id: '2',
    name: 'Task 2',
    start: new Date(2025, 0, 3),
    end: new Date(2025, 0, 10),
    progress: 2,
    budget: 'Rp.3000',
    dependencies: ['1'],
  },
  {
    id: '3',
    name: 'Task 3',
    start: new Date(2025, 0, 6),
    end: new Date(2025, 0, 15),
    progress: 0,
    budget: 'Rp.2000',
    dependencies: ['2'],
  },
];

// Gantt Chart Component
const GanttWithBudget = () => {
  return (
    <Card
      justifyContent="center"
      align="center"
      direction="column"
      w="100%"
      mb="0px"
    >
      <Box minH="260px" minW="100%" mt="1%">
        <Gantt tasks={tasks} TooltipContent={CustomTooltip} />
      </Box>
    </Card>
  );
};

export default GanttWithBudget;
