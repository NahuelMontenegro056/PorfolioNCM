import React, { useState } from 'react'
import { Heading, Box, Textarea, Input, Button, FormControl, FormLabel, Text } from '@chakra-ui/react'

export default function Contact() {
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
    <Box>
      <Heading>Contacto</Heading>
      <Box as="form" mt={4} onSubmit={handleSubmit} maxW="600px">
        <FormLabel>Nombre</FormLabel>
        <Input value={name} onChange={e => setName(e.target.value)} />
        <FormLabel mt={2}>Mail</FormLabel>
        <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <FormLabel mt={2}>Mensaje</FormLabel>
        <Textarea value={message} onChange={e => setMessage(e.target.value)} />
        <Button type="submit" mt={3} colorScheme="teal">Enviar</Button>
        {status && <Text mt={2} color="green.600">{status}</Text>}
      </Box>
    </Box>
  )
}
