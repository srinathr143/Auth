import { VStack, FormControl, FormLabel, Input, Button, Text} from '@chakra-ui/react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'


const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [cpassword, setCPassword] = useState('')
    const {register_user} = useAuth()
    const nav = useNavigate()
    
    const handlelogin = async() => {
       register_user(username,email,password,cpassword)
    }
    const login_page = () => {
        nav('/login')
    }

  return (
    <VStack>
        <FormControl>
            <FormLabel>Username</FormLabel>
                <Input type='text' onChange={(e)=>setUsername(e.target.value)} value={username} />
        </FormControl>
        <FormControl>
            <FormLabel>Email</FormLabel>
                <Input type='email' onChange={(e)=>setEmail(e.target.value)} value={email} />
        </FormControl>
        <FormControl>
            <FormLabel>Password</FormLabel>
                <Input type='password' onChange={(e)=>setPassword(e.target.value)} value={password} />
        </FormControl>
        <FormControl>
            <FormLabel>Confirm Password</FormLabel>
                <Input type='password' onChange={(e)=>setCPassword(e.target.value)} value={cpassword} />
        </FormControl>
        <Button onClick={handlelogin}>Sign UP</Button>
        <Text onClick={login_page}>Go to login page</Text>
    </VStack>
  )
}

export default Register