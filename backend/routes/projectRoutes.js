const express = require('express');
const router = express.Router();

// Data dummy yang akan dikirim ke frontend
const data = {
  projectBudget: [
    {
      id: 1,
      project_name: 'Project Alpha',
      budget: 15000000,
      budget_used: 10000000,
      budget_remainder: 5000000,
      department_id: 80
    },
    {
      id: 2,
      project_name: 'Project Beta',
      budget: 20000000,
      budget_used: 15000000,
      budget_remainder: 5000000,
      department_id: 80
    },
    {
      id: 3,
      project_name: 'Project Gamma',
      budget: 5000000,
      budget_used: 2000000,
      budget_remainder: 3000000,
      department_id: 80
    },
  ],
  projectPerformance: [
    { name: 'project1', actual: 12, expected: 14 },
    { name: 'project2', actual: 44, expected: 54 },
    { name: 'project3', actual: 54, expected: 58 },
    { name: 'project4', actual: 66, expected: 69 },
    { name: 'project5', actual: 81, expected: 86 },
    { name: 'project6', actual: 67, expected: 70 },
  ],
  roboticStatus: {
    status: 'ok',
    message: 'Robotic Task Status is healthy.'
  },
  roboticPlan: {
    plan: 50,
    actual: 30
  },
  roboticPerformance: [], // Endpoint ini kosong, maka akan menampilkan error
  
  // Data untuk Gantt Chart
  ganttProjects: [
    { id: '1', name: 'Project Alpha', start: '2025-08-01', end: '2025-08-30', progress: 50, type: 'project' },
    { id: '2', name: 'Project Beta', start: '2025-09-01', end: '2025-09-20', progress: 30, type: 'project' },
  ],
  ganttTasks: [
    { id: 't1', name: 'Task 1', start: '2025-08-01', end: '2025-08-10', progress: 100, project: '1' },
    { id: 't2', name: 'Task 2', start: '2025-08-11', end: '2025-08-20', progress: 50, project: '1' },
  ]
};

// Endpoint untuk tabel Project Dashboard
router.get('/budget', (req, res) => {
  res.status(200).json({ data: data.projectBudget });
});

// Endpoint untuk grafik tengah
router.get('/performance', (req, res) => {
  res.status(200).json(data.projectPerformance);
});

// Endpoint untuk grafik kiri
router.get('/robotic/plan', (req, res) => {
  res.status(200).json(data.roboticPlan);
});

// Endpoint untuk grafik kanan
router.get('/robotic/status', (req, res) => {
  res.status(200).json(data.roboticStatus);
});

// Endpoint untuk Gantt Chart - data proyek
router.get('/gantt/projects', (req, res) => {
  res.status(200).json(data.ganttProjects);
});

// Endpoint untuk Gantt Chart - data tugas
router.get('/gantt/tasks', (req, res) => {
  const { project_id } = req.query;
  const tasks = data.ganttTasks.filter(task => task.project === project_id);
  res.status(200).json(tasks);
});

module.exports = router;