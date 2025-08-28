import { useState, useEffect } from 'react';
import { Box, Flex, Progress, Table, Tbody, Td, Text, Th, Thead, Tr, useColorModeValue } from '@chakra-ui/react';
import { createColumnHelper, flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import Card from 'components/card/Card';
import Menu from 'components/menu/MainMenu';
import useFetchProjectTask from 'hooks/get_progress_workers';
import useFetchProjectData from 'hooks/useFetch_ProjectData';

const DEFAULT_DEPARTMENT_ID = process.env.REACT_APP_DEFAULT_DEPARTMENT_ID;

const columnHelper = createColumnHelper();

export default function DevelopmentTable() {
  const [queryParams] = useState({ department_id: DEFAULT_DEPARTMENT_ID });
  const { projects, loading: projectLoading, error: projectError } = useFetchProjectData();
  const rawProjectIds = projects?.map((project) => project.id) || [];
  const projectIds = Array.isArray(rawProjectIds) ? [...rawProjectIds] : []; // Pastikan selalu array
  const { project, loading, error } = useFetchProjectTask(projectIds);
  const [sorting, setSorting] = useState([]);
  const textColor = useColorModeValue('secondaryGray.900', 'white');
  const borderColor = useColorModeValue('gray.200', 'whiteAlpha.100');

  // Debug data
  useEffect(() => {
    console.log("Project Tasks:", project);
    console.log("Project IDs:", projectIds);
    console.log("Projects from useFetchProjectData:", projects);
  }, [project, projectIds, projects]);

  // Format data hanya jika project ada dan bukan undefined
  const formattedData = Array.isArray(project) && project.length > 0
    ? Object.values(
        project.reduce((acc, p) => {
          if (p.worker_name && p.name && p.total_tasks !== undefined && p.total_task_done !== undefined) {
            if (!acc[p.worker_name]) {
              acc[p.worker_name] = {
                worker_name: p.worker_name,
                name: [p.name],
                total_tasks: p.total_tasks,
                total_task_done: p.total_task_done,
              };
            } else {
              acc[p.worker_name].name.push(p.name);
              acc[p.worker_name].total_tasks += p.total_tasks;
              acc[p.worker_name].total_task_done += p.total_task_done;
            }
          }
          return acc;
        }, {})
      ).map((p) => ({
        ...p,
        name: p.name.join(', '),
        name_count: p.name.length,
        progress: p.total_tasks ? Math.round((p.total_task_done / p.total_tasks) * 100) : 0,
      }))
    : [];

  const columns = [
    columnHelper.accessor('worker_name', {
      id: 'worker_name',
      header: () => <Text fontSize="12px" color="gray.400">NAME</Text>,
      cell: (info) => <Text color={textColor} fontSize="sm" fontWeight="700">{info.getValue() || 'N/A'}</Text>,
    }),
    columnHelper.accessor('name_count', {
      id: 'name_count',
      header: () => <Text fontSize="12px" color="gray.400">PROJECT</Text>,
      cell: (info) => <Text color={textColor} fontSize="sm" fontWeight="700">{info.getValue() || 0}</Text>,
    }),
    columnHelper.accessor('total_tasks', {
      id: 'total_tasks',
      header: () => <Text fontSize="12px" color="gray.400">TOTAL TASKS</Text>,
      cell: (info) => <Text fontSize="sm" fontWeight="700">{info.getValue() || 0}</Text>,
    }),
    columnHelper.accessor('total_task_done', {
      id: 'total_task_done',
      header: () => <Text fontSize="12px" color="gray.400">TASKS DONE</Text>,
      cell: (info) => <Text fontSize="sm" fontWeight="700">{info.getValue() || 0}</Text>,
    }),
    columnHelper.accessor('progress', {
      id: 'progress',
      header: () => <Text fontSize="12px" color="gray.400">PROGRESS</Text>,
      cell: (info) => (
        <Flex align="center">
          <Text me="10px" color={textColor} fontSize="sm" fontWeight="700">{info.getValue() || 0}%</Text>
          <Progress variant="table" colorScheme="brandScheme" h="8px" w="63px" value={info.getValue() || 0} />
        </Flex>
      ),
    }),
  ];

  // Gunakan useReactTable sebelum return
  const table = useReactTable({
    data: formattedData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <Card flexDirection="column" w="100%" px="0px">
      <Flex px="25px" mb="8px" justifyContent="space-between" align="center">
        <Text color={textColor} fontSize="22px" fontWeight="700">
          Development Table
        </Text>
        <Menu />
      </Flex>
      <Box>
        {loading || projectLoading ? (
          <Text textAlign="center" fontSize="lg" color="gray.500">
            Loading...
          </Text>
        ) : error || projectError ? (
          <Text textAlign="center" fontSize="lg" color="red.500">
            Error: {error || projectError}
          </Text>
        ) : formattedData.length > 0 ? (
          <Table variant="simple" color="gray.500" mb="24px" mt="12px">
            <Thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <Tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th
                      key={header.id}
                      borderColor={borderColor}
                      cursor="pointer"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </Th>
                  ))}
                </Tr>
              ))}
            </Thead>
            <Tbody>
              {table.getRowModel().rows.map((row) => (
                <Tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <Td key={cell.id} borderColor="transparent">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </Td>
                  ))}
                </Tr>
              ))}
            </Tbody>
          </Table>
        ) : (
          <Text textAlign="center" fontSize="lg" color="gray.500">
            Tidak ada data yang tersedia
          </Text>
        )}
        <Text fontSize="md" fontWeight="bold">Debug Data:</Text>
        <pre>{JSON.stringify(project, null, 2)}</pre>
      </Box>
    </Card>
  );
}