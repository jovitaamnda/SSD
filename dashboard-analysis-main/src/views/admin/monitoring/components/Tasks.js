import React, { useState, useEffect } from 'react';
import { Box, Flex, Text, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import Chart from 'react-apexcharts';
import axios from 'axios';

export default function BarChartWithGoals(props) {
  const { ...rest } = props;

  const textColor = useColorModeValue('secondaryGray.900', 'white');

  const [roboticPerformance, setRoboticPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects/robotic/performance');
        setRoboticPerformance(response.data);
      } catch (err) {
        setError('Failed to load robotic performance data.');
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const seriesData = roboticPerformance.map(robot => ({
    x: robot.name,
    y: robot.actual,
    goals: [{ name: 'Expected', value: robot.expected, strokeColor: '#775DD0' }],
  }));

  const options = {
    chart: {
      type: 'bar',
      animations: { enabled: true },
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 5,
        barHeight: '60%',
      },
    },
    colors: ['#00E396'],
    dataLabels: {
      formatter: function (val, opt) {
        const goals = opt.w.config.series[opt.seriesIndex].data[opt.dataPointIndex].goals;
        if (goals && goals.length) {
          return `${val} / ${goals[0].value}`;
        }
        return val;
      },
    },
    xaxis: {
      labels: {
        style: { fontSize: '12px' },
      },
    },
    legend: {
      show: true,
      showForSingleSeries: true,
      customLegendItems: ['Actual', 'Expected'],
      markers: {
        fillColors: ['#00E396', '#775DD0'],
      },
    },
  };

  return (
    <Card p="20px" align="center" direction="column" w="100%" {...rest}>
      <Flex
        px={{ base: '0px', '2xl': '10px' }}
        justifyContent="space-between"
        alignItems="center"
        w="100%"
        mb="8px"
      >
        <Text color={textColor} fontSize="md" fontWeight="600" mt="4px">
          Robotic Actual vs Expected Performance
        </Text>
      </Flex>
      <Box w="100%" maxHeight="300px" overflowY="auto" p="10px">
        {loading ? (
          <Text color={textColor}>Loading data...</Text>
        ) : error ? (
          <Text color="red.500">Error: {error}</Text>
        ) : (
          <Chart
            options={options}
            series={[{ name: 'Actual', data: seriesData }]}
            type="bar"
            height={seriesData.length * 50}
          />
        )}
      </Box>
    </Card>
  );
}