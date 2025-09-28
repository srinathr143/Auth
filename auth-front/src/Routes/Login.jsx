import {
  FormControl,
  FormLabel,
  VStack,
  Button,
  Input,
} from '@chakra-ui/react'
import { useState } from 'react'
import { login } from '../endpoints/api'


const Login = () => {
    const [userName , setUserName] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = () =>{
        login(userName, password)
    }
  return (
    <>
        <VStack>
            <FormControl>
                <FormLabel>Username</FormLabel>
                <Input type='text' onChange={e=>setUserName(e.target.value)} />
            </FormControl>
            <FormControl>
                <FormLabel>Password</FormLabel>
                <Input type='password' onChange={e=>setPassword(e.target.value)} />
            </FormControl>
            <Button onClick={handleLogin}>Login</Button>
        </VStack>
    </>
  )
}

export default Login