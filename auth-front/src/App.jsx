import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import Login from './Routes/Login';
import Menu from './Routes/Menu'

function App() {

  return (
      <ChakraProvider>
        <Router>
          <Routes>
            <Route path='/login' element={<Login/>}/>
            <Route path='/' element={<Menu/>}/>
          </Routes>
        </Router>
      </ChakraProvider>
  )
}

export default App
