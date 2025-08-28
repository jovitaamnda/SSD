import React, { useState, useEffect } from 'react';
import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import axios from 'axios';

const RoboticStatus = () => {
  const textColor = useColorModeValue('secondaryGray.900', 'white');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects/robotic/status');
        setStatus(response.data.message);
      } catch (err) {
        setError("Error: Network Error");
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, []);

  return (
    <Card p="20px" align="center" direction="column" w="100%">
      <Text color={textColor} fontSize="md" fontWeight="600" mt="4px">
        Robotic Task Status
      </Text>
      <Box w="100%" h="300px" display="flex" justifyContent="center" alignItems="center" flexDirection="column">
        {loading ? (
          <Text color={textColor}>Loading...</Text>
        ) : error ? (
          <Text color="red.500">{error}</Text>
        ) : (
          <Text color={textColor}>{status}</Text>
        )}
      </Box>
    </Card>
  );
};
export default RoboticStatus;