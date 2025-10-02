import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Login from './Routes/Login';
import Register from './Routes/Register'
import { ChakraProvider } from '@chakra-ui/react';
import Menu from './Routes/Menu';
import { AuthProvider } from './contexts/useAuth';
import PrivateRoute from './components/PrivateRoute';

const App = () => {
  return (
    <ChakraProvider>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path='/login' element={<Login/>} />
            <Route path='/menu' element={<PrivateRoute><Menu/></PrivateRoute>}/>
            <Route path='/register' element={<Register />} />
          </Routes>
        </AuthProvider>
      </Router>
    </ChakraProvider>
  )
}

export default App