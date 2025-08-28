import { Box, Icon, SimpleGrid, useColorModeValue } from '@chakra-ui/react';
// Custom components
import MiniStatistics from 'components/card/MiniStatistics';
import IconBox from 'components/icons/IconBox';
import React from 'react';
import { useEffect, useState } from 'react';
import {
  MdAddTask,
  MdAttachMoney,
  MdBarChart,
  MdFileCopy,
} from 'react-icons/md';
import Ghanchart from 'views/admin/monitoring/components/Ghanchart';
import Test_chart from 'views/admin/monitoring/components/Test_chart';
import ProjectBudget from 'views/admin/monitoring/components/ProjectBudget';
import GanttWithBudget from 'views/admin/monitoring/components/GanttWithBudget';
import TaskBuget from 'hooks/TaskBuget';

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

export default function UserReports() {
  const brandColor = useColorModeValue('brand.500', 'white');
  const boxBg = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');

  const [stats, setStats] = useState({
    totalBudget: 0,
    totalBudgetUsed: 0,
    totalBudgetRemainder: 0,
    totalTasks: 0,
    totalProjects: 0,
    totalProjectDuration: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/budget?department_id=80',
        );
        const data = await response.json();

        let totalBudget = 0;
        let totalBudgetUsed = 0;
        let totalBudgetRemainder = 0;
        let totalTasks = 0;
        let totalProjectDuration = 0;
        let totalProjectDurationhours = 0;
        let totalProjects = data.projects.length;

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
          totalBudget,
          totalBudgetUsed,
          totalBudgetRemainder,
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
  }, []);

  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3, '2xl': 6 }}
        gap="20px"
        mb="20px"
      >
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={MdBarChart} color={brandColor} />
              }
            />
          }
          name="Total Buget"
          value={`Rp. ${formatNumber(stats.totalBudget)}`}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="Spend Buget"
          value={`Rp. ${formatNumber(stats.totalBudgetUsed)}`}
        />
        <MiniStatistics
          name="Budget Remaining"
          value={`Rp. ${formatNumber(stats.totalBudgetRemainder)}`}
        />
        <MiniStatistics
          name="Total Day Target"
          value={stats.totalProjectDuration}
          growth={stats.totalProjectDurationhours}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg="linear-gradient(90deg, #4481EB 0%, #04BEFE 100%)"
              icon={<Icon w="28px" h="28px" as={MdAddTask} color="white" />}
            />
          }
          name="Total Tasks"
          value={stats.totalTasks}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={MdFileCopy} color={brandColor} />
              }
            />
          }
          name="Total Projects"
          value={stats.totalProjects}
        />
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, md: 2, xl: 2 }} gap="20px" mb="20px">
        {/* <Ghanchart /> */}
        {/* <Test_chart /> */}
        {/* <ProjectBudget /> */}
      </SimpleGrid>
      <GanttWithBudget />
    </Box>
  );
}
