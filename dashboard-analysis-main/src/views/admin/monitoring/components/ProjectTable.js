import React from 'react';
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
} from '@chakra-ui/react';

const ProjectTable = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>No data to display.</p>;
  }

  return (
    <TableContainer>
      <Table variant="simple" colorScheme="teal">
        <Thead>
          <Tr>
            <Th>Project Name</Th>
            <Th>Budget</Th>
            <Th>Budget Used</Th>
            <Th>Budget Remainder</Th>
          </Tr>
        </Thead>
        <Tbody>
          {data.map((project) => (
            <Tr key={project.id}>
              <Td>{project.project_name}</Td>
              <Td>{project.budget.toLocaleString()}</Td>
              <Td>{project.budget_used.toLocaleString()}</Td>
              <Td>{project.budget_remainder.toLocaleString()}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default ProjectTable;