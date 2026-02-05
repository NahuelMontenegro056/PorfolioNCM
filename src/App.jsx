import React, { useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import Particles from 'react-tsparticles'
import { loadFull } from 'tsparticles'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine)
  }, [])

  const particlesOptions = {
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: true, mode: 'push' }
      },
      modes: { push: { quantity: 4 }, grab: { distance: 140, links: { opacity: 0.8 } } }
    },
    particles: {
      color: { value: '#0bb9b9' },
      links: { color: '#0bb9b9', distance: 150, enable: true, opacity: 0.4, width: 1 },
      move: { enable: true, speed: 1.5, outModes: { default: 'out' } },
      number: { density: { enable: true, area: 800 }, value: 50 },
      opacity: { value: 0.7 },
      shape: { type: 'circle' },
      size: { value: { min: 1, max: 4 } }
    },
    detectRetina: true
  }

  return (
    <Box minH="100vh">
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} style={{ position: 'fixed', inset: 0, zIndex: 0 }} />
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
import React, { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Por favor, complete todos los campos.')
      return
    }
    setStatus('Gracias por contactarme!')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="container">
      <header>
        <h1>Hola! Mi nombre es Nahuel</h1>
      </header>

      <main className="main-grid">
        <div className="profile">
          <img src="/imagen/foto.jpg" alt="Foto de Nahuel Montenegro" />
          <div className="contact-card">
            <ul>
              <li>Apellido: Montenegro</li>
              <li>Contacto: 3424219063</li>
              <li>Domicilio: Santa Fe / Santo Tomé</li>
              <li>Estado Civil: Soltero</li>
              <li>Fecha de Nacimiento: 09/09/1995</li>
              <li>Nacionalidad: Argentina</li>
            </ul>
          </div>
        </div>

        <div className="form-area">
          <h2>Formulario de Contacto</h2>
          <form onSubmit={handleSubmit} aria-label="Formulario de contacto">
            <label htmlFor="name">Nombre:</label>
            <input id="name" value={name} onChange={e => setName(e.target.value)} />

            <label htmlFor="email">Mail:</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />

            <label htmlFor="message">Mensaje:</label>
            <textarea id="message" value={message} onChange={e => setMessage(e.target.value)} />

            <button type="submit">Enviar</button>
          </form>
          {status && <p className="status">{status}</p>}

          <footer className="profile-footer">
            <h3>LinkedIn</h3>
            <a href="https://www.linkedin.com/in/nahuel-montenegro-58378b1b3" target="_blank" rel="noopener noreferrer">Mi perfil</a>
          </footer>
        </div>
      </main>
    </div>
  )
}
