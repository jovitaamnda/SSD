import React, { useState } from 'react';
import {
  Box,
  SimpleGrid,
  Icon,
  Skeleton,
  useColorModeValue,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import MiniStatistics from 'components/card/MiniStatistics';
import IconBox from 'components/icons/IconBox';
import {
  MdAddTask,
  MdMoney,
  MdBarChart,
  MdFileCopy,
} from 'react-icons/md';
import useFetchBudget from 'hooks/useFetch_ProjectBudget';
import AnimatedNumber from './AnimatedNumber';

const MotionBox = motion(Box);

export default function BudgetStats() {
  const [queryParams] = useState({ department_id: 80 });
  const { stats, loading, error } = useFetchBudget(queryParams);

  const brandColor = useColorModeValue('brand.500', 'white');
  const boxBg = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');

  // Menghitung statistik dari data yang diterima
  const totalBudget = stats ? stats.reduce((acc, curr) => acc + curr.budget, 0) : 0;
  const totalBudgetUsed = stats ? stats.reduce((acc, curr) => acc + curr.budget_used, 0) : 0;
  const totalBudgetRemainder = stats ? stats.reduce((acc, curr) => acc + curr.budget_remainder, 0) : 0;
  const totalProjects = stats ? stats.length : 0;
  
  // Data dummy untuk Total Tasks dan Total Days Target
  // Karena tidak ada di backend, kita gunakan nilai tetap
  const totalTasks = 150;
  const totalDaysTarget = 365;

  return (
    <Box>
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3, '2xl': 6 }}
        gap="20px"
        mb="20px"
      >
        {loading ? (
          [...Array(6)].map((_, index) => (
            <Skeleton key={index} height="80px" borderRadius="10px" />
          ))
        ) : error ? (
          <Box color="red.500">Error loading data</Box>
        ) : (
          <>
            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <MiniStatistics
                startContent={<IconBox w="56px" h="56px" bg={boxBg} icon={<Icon w="32px" h="32px" as={MdBarChart} color={brandColor} />} />}
                name="Total Budget"
                value={<AnimatedNumber value={totalBudget} />}
              />
            </MotionBox>
            
            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <MiniStatistics
                startContent={<IconBox w="56px" h="56px" bg={boxBg} icon={<Icon w="32px" h="32px" as={MdMoney} color={brandColor} />} />}
                name="Spent Budget"
                value={<AnimatedNumber value={totalBudgetUsed} />}
              />
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <MiniStatistics
                name="Budget Remaining"
                value={<AnimatedNumber value={totalBudgetRemainder} />}
              />
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <MiniStatistics
                name="Total Days Target"
                value={<AnimatedNumber value={totalDaysTarget} />}
                growth={
                  // Karena tidak ada data di backend, kita gunakan placeholder
                  <AnimatedNumber value={8760} />
                }
              />
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              <MiniStatistics
                startContent={<IconBox w="56px" h="56px" bg="linear-gradient(90deg, #4481EB 0%, #04BEFE 100%)" icon={<Icon w="28px" h="28px" as={MdAddTask} color="white" />} />}
                name="Total Tasks"
                value={<AnimatedNumber value={totalTasks} />}
              />
            </MotionBox>

            <MotionBox
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <MiniStatistics
                startContent={<IconBox w="56px" h="56px" bg={boxBg} icon={<Icon w="32px" h="32px" as={MdFileCopy} color={brandColor} />} />}
                name="Total Projects"
                value={<AnimatedNumber value={totalProjects} />}
              />
            </MotionBox>
          </>
        )}
      </SimpleGrid>
    </Box>
  );
}