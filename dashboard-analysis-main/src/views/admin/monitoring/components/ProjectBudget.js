import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Flex, Text, Button, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import ProjectTable from './ProjectTable';

const ProjectBudget = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const textColor = useColorModeValue('secondaryGray.900', 'white');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects/budget');
        setData(response.data.data);
      } catch (err) {
        setError('Error fetching project budget.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleTable = () => {
    setShowTable(!showTable);
  };

  return (
    <Card p="20px" align="center" direction="column" w="100%">
      <Flex justifyContent="space-between" alignItems="center" w="100%" mb="8px">
        <Text color={textColor} fontSize="lg" fontWeight="600">
          Project Dashboard
        </Text>
        <Button onClick={toggleTable}>
          {showTable ? 'Hide Table' : 'Show Table'}
        </Button>
      </Flex>
      <Box w="100%">
        {loading ? (
          <Text color={textColor}>Loading budget data...</Text>
        ) : error ? (
          <Text color="red.500">Error: {error}</Text>
        ) : showTable ? (
          <ProjectTable data={data} />
        ) : (
          <Text color={textColor}>Tabel disembunyikan. Klik "Show Table" untuk melihat.</Text>
        )}
      </Box>
    </Card>
  );
};

export default ProjectBudget;