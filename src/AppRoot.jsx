import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

export default function AppRoot() {
  return (
    <Box minH="100vh" bgGradient="linear(to-br, teal.50, white)">
      <MainLayout>
        <Box position="relative" zIndex={1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Box>
      </MainLayout>
    </Box>
  )
}
