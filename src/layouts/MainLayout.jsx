import React from 'react'
import { Box, HStack, VStack, Heading, Link as ChakraLink, IconButton, useBreakpointValue } from '@chakra-ui/react'
import { Link, NavLink } from 'react-router-dom'
import { HamburgerIcon } from '@chakra-ui/icons'

export default function MainLayout({ children }) {
  const showSidebar = useBreakpointValue({ base: false, md: true })

  const NavItem = ({ to, children }) => (
    <ChakraLink as={NavLink} to={to} px={3} py={2} rounded="md" _activeLink={{ bg: 'gray.100' }}>
      {children}
    </ChakraLink>
  )

  return (
    <HStack align="start" spacing={0} minH="100vh">
      {showSidebar ? (
        <VStack as="nav" spacing={4} p={4} minW="220px" bg="gray.50" align="stretch">
          <Heading size="sm">Nahuel</Heading>
          <NavItem to="/">Inicio</NavItem>
          <NavItem to="/about">Sobre mí</NavItem>
          <NavItem to="/contact">Contacto</NavItem>
        </VStack>
      ) : (
        <Box p={2}>
          <IconButton aria-label="menu" icon={<HamburgerIcon />} />
        </Box>
      )}

      <Box flex="1" p={6}>
        {children}
      </Box>
    </HStack>
  )
}
