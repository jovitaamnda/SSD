import React from 'react';

import { Icon } from '@chakra-ui/react';
import {
  MdBarChart,
  MdDashboard,
  MdPerson,
  MdHome,
  MdLock,
  MdOutlineShoppingCart,
} from 'react-icons/md';

// Admin Imports
import MainDashboard from 'views/admin/default';
import Mainproject from 'views/admin/monitoring';
import NFTMarketplace from 'views/admin/marketplace';
import DataTables from 'views/admin/dataTables';


const routes = [
  {
    name: 'Main Dashboard',
    layout: '/admin',
    path: '/default',
    icon: <Icon as={MdHome} width="20px" height="20px" color="inherit" />,
    component: <MainDashboard />,
    exact: true,
  },
  {
    name: 'Project Dashboard',
    layout: '/admin',
    path: '/monitoring',
    icon: <Icon as={MdBarChart} width="20px" height="20px" color="inherit" />,
    component: <Mainproject />,
    exact: true,
  },
  {
    name: 'Catalog',
    layout: '/admin',
    path: '/catalog',
    icon: <Icon as={MdOutlineShoppingCart} width="20px" height="20px" color="inherit" />,
    component: <NFTMarketplace />,
    secondary: true,
    exact: true,
  },
  {
    name: 'Data Tables',
    layout: '/admin',
    path: '/data-tables',
    icon: <Icon as={MdBarChart} width="20px" height="20px" color="inherit" />,
    component: <DataTables />,
    exact: true,
  },
  
];

export default routes;