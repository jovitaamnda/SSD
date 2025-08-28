import { Box, Button, Flex, Icon, useColorModeValue } from '@chakra-ui/react';
import Card from 'components/card/Card.js';
import 'gantt-task-react/dist/index.css';
import { Gantt, ViewMode } from 'gantt-task-react';
import { MdBarChart, MdOutlineCalendarToday } from 'react-icons/md';
// import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
import { getStartEndDateForProject, initTasks } from '../Helper.jsx';
import { ViewSwitcher } from 'views/admin/monitoring/components/view-switcher';
import 'views/admin/monitoring/components/Ghanchart.css';

function Ghanchart() {
  const [view, setView] = useState(ViewMode.Day);
  // const [tasks, setTasks] = useState(initTasks());
  const [tasks, setTasks] = useState([]);
  const [isChecked, setIsChecked] = useState(true);

  const columnWidth =
    view === ViewMode.Month ? 300 : view === ViewMode.Week ? 250 : 65;

  const loginAndFetchTasks = async () => {
    try {
      // 1. Login ke API
      const loginResponse = await fetch(
        'http://103.150.88.38:8079/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            login: 'api_login', // Ganti dengan username
            password: 'test123', // Ganti dengan password
          }),
        },
      );

      if (!loginResponse.ok) {
        throw new Error('Gagal login ke API.');
      }

      // Ambil cookie dari respons login
      const setCookieHeader = loginResponse.headers.get('set-cookie');
      if (!setCookieHeader) {
        throw new Error('Cookie tidak ditemukan dalam respons login.');
      }

      // Gabungkan cookie untuk digunakan dalam header permintaan berikutnya
      const cookies = setCookieHeader
        .split(',')
        .map((cookie) => cookie.trim())
        .join('; ');

      // 2. Fetch data project-budget dengan cookies
      const projectResponse = await fetch(
        'http://103.150.88.38:8079/api/get/project-budget?department_id=28',
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Cookie: cookies, // Menyertakan cookie dalam header
          },
        },
      );

      if (!projectResponse.ok) {
        throw new Error('Gagal mengambil data project-budget.');
      }

      const projectData = await projectResponse.json();

      // 3. Format data untuk Gantt Chart
      if (projectData.code === 200 && projectData.data) {
        const apiTasks = projectData.data.flatMap((project) =>
          project.task_ids.map((task) => ({
            id: task.id.toString(),
            name: task.name,
            start: task.planned_date_begin
              ? new Date(task.planned_date_begin.split('/').reverse().join('-'))
              : new Date(), // Default ke hari ini jika tidak ada tanggal mulai
            end: task.planned_date_end
              ? new Date(task.planned_date_end.split('/').reverse().join('-'))
              : new Date(), // Default ke hari ini jika tidak ada tanggal selesai
            progress: task.task_percentage || 0,
            type: task.task_type || 'task', // Default ke 'task'
            project: project.id, // ID proyek sebagai pengelompokan
          })),
        );

        setTasks(apiTasks);
      } else {
        alert('Data tidak ditemukan atau API mengembalikan error');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan: ' + error.message);
    }
  };

  useEffect(() => {
    const loginAndFetchTasks = async () => {
      try {
        const loginResponse = await fetch(
          'http://103.150.88.38:8079/api/auth/login',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              login: 'api_login',
              password: 'test123',
            }),
          },
        );

        if (!loginResponse.ok) {
          throw new Error('Gagal login ke API.');
        }

        const setCookieHeader = loginResponse.headers.get('set-cookie');
        if (!setCookieHeader) {
          throw new Error('Cookie tidak ditemukan dalam respons login.');
        }

        const cookies = setCookieHeader
          .split(',')
          .map((cookie) => cookie.trim())
          .join('; ');

        const projectResponse = await fetch(
          'http://103.150.88.38:8079/api/get/project-budget?department_id=28',
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Cookie: cookies,
            },
          },
        );

        if (!projectResponse.ok) {
          throw new Error('Gagal mengambil data project-budget.');
        }

        const projectData = await projectResponse.json();

        if (projectData.code === 200 && projectData.data) {
          const apiTasks = projectData.data.flatMap((project) =>
            project.task_ids.map((task) => ({
              id: task.id.toString(),
              name: task.name,
              start: task.planned_date_begin
                ? new Date(
                    task.planned_date_begin.split('/').reverse().join('-'),
                  )
                : new Date(), // Default ke hari ini jika tidak ada tanggal mulai
              end: task.planned_date_end
                ? new Date(task.planned_date_end.split('/').reverse().join('-'))
                : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default 7 hari ke depan jika tidak ada tanggal selesai
              progress: task.task_percentage || 0,
              type: task.task_type || 'task',
              project: project.id,
            })),
          );

          // Filter hanya data valid
          const validTasks = apiTasks.filter(
            (task) =>
              task.start && task.end && !isNaN(task.start) && !isNaN(task.end),
          );

          console.log('Formatted tasks:', apiTasks);
          console.log('Valid tasks:', validTasks);

          setTasks(validTasks);
        } else {
          alert('Data tidak ditemukan atau API mengembalikan error');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan: ' + error.message);
      }
    };

    loginAndFetchTasks();
  }, []);

  const handleTaskChange = (task) => {
    console.log('On date change Id:' + task.id);
    let newTasks = tasks.map((t) => (t.id === task.id ? task : t));
    if (task.project) {
      const [start, end] = getStartEndDateForProject(newTasks, task.project);
      const project =
        newTasks[newTasks.findIndex((t) => t.id === task.project)];
      if (
        project.start.getTime() !== start.getTime() ||
        project.end.getTime() !== end.getTime()
      ) {
        const changedProject = { ...project, start, end };
        newTasks = newTasks.map((t) =>
          t.id === task.project ? changedProject : t,
        );
      }
    }
    setTasks(newTasks);
  };

  const handleTaskDelete = (task) => {
    const conf = window.confirm('Are you sure about ' + task.name + ' ?');
    if (conf) {
      setTasks(tasks.filter((t) => t.id !== task.id));
    }
    return conf;
  };

  const handleProgressChange = async (task) => {
    setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    console.log('On progress change Id:' + task.id);
  };

  const handleDblClick = (task) => {
    alert('On Double Click event Id:' + task.id);
  };

  const handleSelect = (task, isSelected) => {
    console.log(task.name + ' has ' + (isSelected ? 'selected' : 'unselected'));
  };

  const handleExpanderClick = (task) => {
    setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    console.log('On expander click Id:' + task.id);
  };

  return (
    <div>
      <ViewSwitcher
        onViewModeChange={(viewMode) => setView(viewMode)}
        onViewListChange={setIsChecked}
        isChecked={isChecked}
      />
      <Gantt
        tasks={tasks}
        viewMode={view}
        // onDateChange={handleTaskChange}
        // onDelete={handleTaskDelete}
        // onProgressChange={handleProgressChange}
        onDoubleClick={handleDblClick}
        onSelect={handleSelect}
        onExpanderClick={handleExpanderClick}
        listCellWidth={isChecked ? '155px' : ''}
        ganttHeight={300}
        columnWidth={columnWidth}
      />
    </div>
  );
}

export default function Test_chart(props) {
  const { ...rest } = props;

  const textColorSecondary = useColorModeValue('secondaryGray.600', 'white');
  const boxBg = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');
  const iconColor = useColorModeValue('brand.500', 'white');
  const bgButton = useColorModeValue('secondaryGray.300', 'whiteAlpha.100');
  const bgHover = useColorModeValue(
    { bg: 'secondaryGray.400' },
    { bg: 'whiteAlpha.50' },
  );
  const bgFocus = useColorModeValue(
    { bg: 'secondaryGray.300' },
    { bg: 'whiteAlpha.100' },
  );

  return (
    <Card
      justifyContent="center"
      align="center"
      direction="column"
      w="200%"
      mb="0px"
      {...rest}
    >
      <Flex justify="space-between" ps="0px" pe="20px" pt="5px">
        <Flex align="center" w="100%">
          <Button
            bg={boxBg}
            fontSize="sm"
            fontWeight="500"
            color={textColorSecondary}
            borderRadius="7px"
          >
            <Icon
              as={MdOutlineCalendarToday}
              color={textColorSecondary}
              me="4px"
            />
            This month
          </Button>
          <Button
            ms="auto"
            align="center"
            justifyContent="center"
            bg={bgButton}
            _hover={bgHover}
            _focus={bgFocus}
            _active={bgFocus}
            w="37px"
            h="37px"
            lineHeight="100%"
            borderRadius="10px"
            {...rest}
          >
            <Icon as={MdBarChart} color={iconColor} w="24px" h="24px" />
          </Button>
        </Flex>
      </Flex>
      <Flex w="100%" flexDirection={{ base: 'column', lg: 'row' }}>
        <Box minH="260px" minW="100%" mt="1%">
          <div style={{ width: '100%', height: 'auto' }}>
            <Ghanchart />
          </div>
        </Box>
      </Flex>
    </Card>
  );
}
