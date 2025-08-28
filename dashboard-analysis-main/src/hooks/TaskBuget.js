import { useState, useEffect } from 'react';

const formatDate = (dateString) => {
  if (!dateString) return null;
  const [day, month, year, hour, minute] = dateString.split(/[\s/:]/);
  return new Date(`${year}-${month}-${day}T${hour}:${minute}:00`);
};

const calculateWorkHours = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;

  const start = new Date(startDate);
  const end = new Date(endDate);

  const durationInMillis = end - start;
  const durationInHours = durationInMillis / (1000 * 3600);
  if (durationInHours < 0) return 0;

  return durationInHours;
};

const formatNumber = (num) => {
  if (num >= 1e9) {
    const result = num / 1e9;
    return result % 1 === 0
      ? result.toFixed(0) + ' M'
      : result.toFixed(1) + ' M';
  }

  if (num >= 1e6) {
    const result = num / 1e6;
    return result % 1 === 0
      ? result.toFixed(0) + ' Jt'
      : result.toFixed(1) + ' Jt';
  }

  if (num >= 1e3) {
    const result = num / 1e3;
    return result % 1 === 0
      ? result.toFixed(0) + ' Rb'
      : result.toFixed(1) + ' Rb';
  }

  return num.toLocaleString();
};

const TaskBuget = (departmentId) => {
  const [stats, setStats] = useState({
    totalBudget: 0,
    totalBudgetUsed: 0,
    totalBudgetRemainder: 0,
    totalTasks: 0,
    totalProjects: 0,
    totalProjectDuration: 0,
    totalProjectDurationhours: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/budget?department_id=${departmentId}`,
        );
        const data = await response.json();

        let totalBudget = 0;
        let totalBudgetUsed = 0;
        let totalBudgetRemainder = 0;
        let totalTasks = 0;
        let totalProjectDuration = 0;
        let totalProjectDurationhours = 0;
        let totalProjects = data.projects.length;

        // gantt
        let id = '1';
        let name = 'Dashboard';
        let start = new Date(2025, 0, 1);
        let end = new Date(2025, 0, 5);
        let progress = 50;
        let budget = 'Rp.5000';
        let type = 'project';
        let dependencies = [];
        let hideChildren = false;
        let project = '1';

        data.projects.forEach((project) => {
          totalBudget += project.budget;
          totalBudgetUsed += project.budget_used;
          totalBudgetRemainder += project.budget_remainder;
          totalTasks += project.task_ids.length;

          if (project.date_start && project.date) {
            const beginDate = new Date(project.date_start);
            const endDate = new Date(project.date);
            const duration = (endDate - beginDate) / (1000 * 3600 * 24);
            project.duration_days = duration;
            totalProjectDuration += duration;
          } else {
            project.duration_days = 0;
          }

          project.task_ids.forEach((hour) => {
            const beginDate = formatDate(hour.planned_date_begin);
            const endDate = formatDate(hour.planned_date_end);
            const workHours = calculateWorkHours(beginDate, endDate);
            totalProjectDurationhours += workHours;
          });
        });

        setStats({
          totalBudget: formatNumber(totalBudget),
          totalBudgetUsed: formatNumber(totalBudgetUsed),
          totalBudgetRemainder: formatNumber(totalBudgetRemainder),
          totalTasks,
          totalProjects,
          totalProjectDuration,
          totalProjectDurationhours,
        });
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [departmentId]);

  return stats;
};

export default TaskBuget;
