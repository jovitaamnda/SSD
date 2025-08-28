import { Box, Icon, SimpleGrid, useColorModeValue } from '@chakra-ui/react';
// Custom components
import MiniStatistics from 'components/card/MiniStatistics';
import IconBox from 'components/icons/IconBox';
import React from 'react';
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

export default function UserReports() {
  const brandColor = useColorModeValue('brand.500', 'white');
  const boxBg = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');

  const stats = TaskBuget(80);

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
          value={`Rp. ${stats.totalBudget}`}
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
          value={`Rp. ${stats.totalBudgetUsed}`}
        />
        <MiniStatistics
          name="Budget Remaining"
          value={`Rp. ${stats.totalBudgetRemainder}`}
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
