// Chakra imports
import { Portal, Box, useDisclosure } from '@chakra-ui/react';
import Footer from 'components/footer/FooterAdmin.js';
// Layout components
import Navbar from 'components/navbar/NavbarAdmin.js';
import Sidebar from 'components/sidebar/Sidebar.js';
import { SidebarContext } from 'contexts/SidebarContext';
import React, { useState, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import routes from 'routes.js';

// Custom Chakra theme
export default function Dashboard(props) {
  const { ...rest } = props;
  // states and functions
  const [fixed] = useState(false);
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const location = useLocation(); // Menggunakan useLocation untuk path aktif

  // Fungsi untuk mendapatkan rute aktif berdasarkan path saat ini
  const getActiveRoute = (routes) => {
    for (let i = 0; i < routes.length; i++) {
      if (routes[i].collapse) {
        let collapseActiveRoute = getActiveRoute(routes[i].items);
        if (collapseActiveRoute) return collapseActiveRoute;
      } else if (routes[i].category) {
        let categoryActiveRoute = getActiveRoute(routes[i].items);
        if (categoryActiveRoute) return categoryActiveRoute;
      } else {
        const fullPath = routes[i].layout + routes[i].path;
        if (fullPath === location.pathname) {
          return routes[i].name;
        }
      }
    }
    return 'Default Brand Text'; // Fallback jika tidak ada kecocokan
  };

  // Fungsi untuk mendapatkan status navbar sekunder
  const getActiveNavbar = (routes) => {
    for (let i = 0; i < routes.length; i++) {
      if (routes[i].collapse) {
        let collapseActiveNavbar = getActiveNavbar(routes[i].items);
        if (collapseActiveNavbar !== undefined) return collapseActiveNavbar;
      } else if (routes[i].category) {
        let categoryActiveNavbar = getActiveNavbar(routes[i].items);
        if (categoryActiveNavbar !== undefined) return categoryActiveNavbar;
      } else {
        const fullPath = routes[i].layout + routes[i].path;
        if (fullPath === location.pathname) {
          return routes[i].secondary;
        }
      }
    }
    return false;
  };

  // Fungsi untuk mendapatkan teks navbar (jika ada)
  const getActiveNavbarText = (routes) => {
    for (let i = 0; i < routes.length; i++) {
      if (routes[i].collapse) {
        let collapseActiveNavbar = getActiveNavbarText(routes[i].items);
        if (collapseActiveNavbar !== undefined) return collapseActiveNavbar;
      } else if (routes[i].category) {
        let categoryActiveNavbar = getActiveNavbarText(routes[i].items);
        if (categoryActiveNavbar !== undefined) return categoryActiveNavbar;
      } else {
        const fullPath = routes[i].layout + routes[i].path;
        if (fullPath === location.pathname) {
          return routes[i].messageNavbar;
        }
      }
    }
    return undefined;
  };

  // Fungsi untuk mendapatkan rute yang akan dirender
  const getRoutes = (routes) => {
    return routes.map((route, key) => {
      if (route.layout === '/admin') {
        return <Route path={`${route.path}`} element={route.component} key={key} />;
      }
      if (route.collapse) {
        return getRoutes(route.items);
      }
      return null;
    });
  };

  const getRoute = () => {
    return window.location.pathname !== '/admin/full-screen-maps';
  };

  // Efek untuk memastikan arah dokumen adalah LTR
  useEffect(() => {
    document.documentElement.dir = 'ltr';
  }, []);

  const { onOpen } = useDisclosure();

  return (
    <Box>
      <Box>
        <SidebarContext.Provider
          value={{
            toggleSidebar,
            setToggleSidebar,
          }}
        >
          <Sidebar routes={routes} display="none" {...rest} />
          <Box
            maxWidth="100%"
            w="100%"
            ml="20px"
            transition="all 0.33s cubic-bezier(0.685, 0.0473, 0.346, 1)"
            transitionDuration=".2s, .2s, .35s"
            transitionProperty="top, bottom, width"
            transitionTimingFunction="linear, linear, ease"
          >
            <Portal>
              <Box>
                <Navbar
                  onOpen={onOpen}
                  logoText={'Surya Sarana Dinamika'}
                  brandText={getActiveRoute(routes)}
                  secondary={getActiveNavbar(routes)}
                  message={getActiveNavbarText(routes)}
                  fixed={fixed}
                  {...rest}
                />
              </Box>
            </Portal>

            {getRoute() ? (
              <Box
                mx="auto"
                p={{ base: '20px', md: '30px' }}
                pe="20px"
                minH="100vh"
                pt="50px"
                ml="20px"
              >
                <Routes>
                  {getRoutes(routes)}
                  <Route path="/" element={<Navigate to="/admin/default" replace />} />
                </Routes>
              </Box>
            ) : null}
            <Box>
              <Footer />
            </Box>
          </Box>
        </SidebarContext.Provider>
      </Box>
    </Box>
  );
}