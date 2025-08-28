import React, { useState } from "react";
import { Box, Flex, Icon, useColorModeValue } from "@chakra-ui/react";
import { Scrollbars } from "react-custom-scrollbars-2";
import PropTypes from "prop-types";
import Content from "components/sidebar/components/Content";
import { FaHome, FaUser, FaCog, FaChartBar, FaChevronRight} from "react-icons/fa";

function Sidebar({ routes }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Hooks harus dipanggil di awal tanpa kondisi
  const shadowLight = "14px 17px 40px 4px rgba(112, 144, 176, 0.08)";
  const shadowDark = "unset";
  const sidebarBg = useColorModeValue("white", "navy.800");
  const shadow = useColorModeValue(shadowLight, shadowDark);
  
  const variantChange = "0.2s ease-in-out";
  const sidebarWidth = isExpanded ? "300px" : "60px";

  return (
    <Box
      display={{ sm: "none", xl: "block" }}
      position="fixed"
      minH="100vh"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      zIndex="1000"
    >
      <Box
        bg={sidebarBg}
        transition={variantChange}
        w={sidebarWidth}
        h="100vh"
        overflow="hidden"
        boxShadow={isExpanded ? shadow : "none"} // Kondisi diterapkan di sini, bukan pada Hooks
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
      >
        <Scrollbars autoHide style={{ width: sidebarWidth, height: "100%" }}>
          <Box p={4}>
            {isExpanded ? (
              <Content routes={routes} />
            ) : (
              <Flex direction="column" align="center" justify="center" h="100%" gap="20px" mt="380px">
              <Icon as={FaChevronRight} boxSize={6} my={2} />
            </Flex>
            )}
          </Box>
        </Scrollbars>
      </Box>
    </Box>
  );
}

Sidebar.propTypes = {
  routes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
    })
  ).isRequired,
};

export const SidebarResponsive = ({ routes }) => (
  <Box>
    <p>Responsive Sidebar</p>
  </Box>
);

SidebarResponsive.propTypes = {
  routes: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      icon: PropTypes.elementType.isRequired,
    })
  ).isRequired,
};

export default Sidebar;
