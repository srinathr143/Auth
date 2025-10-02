import { VStack, FormControl, FormLabel, Input, Button, Text} from '@chakra-ui/react'
import { useState } from 'react'
import { useAuth } from '../contexts/useAuth'
import { useNavigate } from 'react-router-dom'


const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const {login_user} = useAuth()
    const nav = useNavigate()
    
    const handlelogin = async() => {
       login_user(username,password)
    }

    const handleregister = () =>{
      nav('/register')
    }

  return (
    <VStack>
        <FormControl>
            <FormLabel>Username</FormLabel>
                <Input type='text' onChange={(e)=>setUsername(e.target.value)} value={username} />
        </FormControl>
        <FormControl>
            <FormLabel>Password</FormLabel>
                <Input type='password' onChange={(e)=>setPassword(e.target.value)} value={password} />
        </FormControl>
        <Button onClick={handlelogin}>Login</Button>
        <Text onClick={handleregister}>Does not have an account? SignUP</Text>
    </VStack>
  )
}

export default Login