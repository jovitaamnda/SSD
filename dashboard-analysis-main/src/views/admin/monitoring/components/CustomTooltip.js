import { Box, Text, Divider } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const CustomTooltip = ({ task }) => {
  if (!task || !task.name) {
    return null; // Pastikan task dan nama task ada
  }

  // Tangani tanggal yang tidak valid
  const duration = task.start && task.end ? Math.ceil((task.end.getTime() - task.start.getTime()) / (1000 * 60 * 60 * 24)) : 'N/A';

  return (
    <MotionBox
      position="fixed"
      top="20%"
      left="50%"
      transform="translate(-50%, -50%)"
      bg="white"
      boxShadow="lg"
      borderRadius="md"
      p={4}
      border="1px solid"
      borderColor="gray.200"
      fontSize="14px"
      minW="300px"
      whiteSpace="nowrap"
      zIndex="999"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Text fontWeight="bold" mb={2} fontSize="16px">
        {task.name}
      </Text>
      <Divider mb={2} />
      <Text>
        <b>📆 Duration:</b> {duration} day(s)
      </Text>
      <Text>
        <b>📊 Progress:</b> {task.progress}%
      </Text>
      <Text>
        {/* Tambahkan pengecekan dengan optional chaining (?.) */}
        <b>📂 Analytic Account:</b> {task.analytic_account || 'N/A'}
      </Text>
      <Text>
        <b>👨‍💼 Project Manager:</b> {task.project_manager || 'N/A'}
      </Text>
      <Text fontWeight="bold" mt={1}>
        <b>👷 Workers:</b> {task.workers?.length || 0}
      </Text>
      <Divider my={2} />
      <Text>
        <b>✅ Total Tasks:</b> {task.total_tasks || 'N/A'}
      </Text>
      <Text>
        <b>💰 Budget:</b> Rp.{task.budget || 'N/A'}
      </Text>
      <Text>
        <b>🔻 Budget Used:</b> Rp.{task.budget_used || 'N/A'}
      </Text>
      <Text>
        <b>💵 Budget Remaining:</b> Rp.{task.budget_remaining || 'N/A'}
      </Text>
    </MotionBox>
  );
};

export default CustomTooltip;