import {useState, useEffect} from 'react'
import { VStack, Heading, Text, Button } from '@chakra-ui/react'
import { get_data, logout } from '../endpoints/api'
import { useNavigate } from 'react-router-dom'

const Menu = () => {
    const [note, setNote] = useState([])
    const nav = useNavigate()
    useEffect(()=>{
        const info = async() => {
        const response = await get_data()
        setNote(response)
    }
    info()
    },[])

    const handlelogout = async() => {
        const response = await logout()
        nav('/login')
    }
  return (
    <VStack>
        <Heading>
            Welcome back User
        </Heading>
        <VStack>
            {note.map((n,i)=>(
                <Text key={i}>{n.description}</Text>
            ))}
        </VStack>
        <Button onClick={handlelogout} colorScheme='red'>Logout</Button>
    </VStack>
  )
}

export default Menu