import React from 'react';
import ProjectBudget from './components/ProjectBudget';
import GanttWithBudget from 'views/admin/monitoring/components/GanttWithBuget';
import Apexcharts from 'views/admin/monitoring/components/apexcharts';
import ProjectProgress from 'views/admin/monitoring/components/ProjectProgress';
import RoboticStatus from 'views/admin/monitoring/components/RoboticStatus';
import BarChartWithGoals from './components/BarChartWithGoals';
import { Box, SimpleGrid } from '@chakra-ui/react';

export default function UserReports() {
  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      <ProjectBudget />

      <SimpleGrid columns={{ base: 1, md: 1, xl: 1 }} gap="20px" mb="20px">
        <GanttWithBudget />
      </SimpleGrid>

      <SimpleGrid
        columns={{ base: 1, md: 2, xl: 3 }}
        gap="20px"
        mb="20px"
        gridTemplateColumns={{ base: '1fr', md: '25% 50% 25%' }}
      >
        {/* Kolom Kiri: Robotic Plan vs Actual */}
        <SimpleGrid columns={{ base: 1, md: 1, xl: 1 }} gap="20px">
          <Apexcharts />
        </SimpleGrid>

        {/* Kolom Tengah: Actual vs Expected Performance Project */}
        <SimpleGrid columns={{ base: 1, md: 1, xl: 1 }} gap="20px">
          <ProjectProgress />
        </SimpleGrid>

        {/* Kolom Kanan: Robotic Task Status */}
        <SimpleGrid columns={{ base: 1, md: 1, xl: 1 }} gap="20px">
          <RoboticStatus />
        </SimpleGrid>
      </SimpleGrid>
    </Box>
  );
}