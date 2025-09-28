import { VStack, Heading, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { get_note } from "../endpoints/api"

const Menu = () => {
    const [note, setNote] = useState([])
    useEffect(()=>{
        const fetchNote = async() =>{
            const notes = await get_note()
            setNote(notes)
        }
        fetchNote()
    },[])
  return (
    
    <VStack>
        <Heading>
            Welcome Back User
        </Heading>
        <VStack>
            {note.map((noteItem,index)=>(
                <Text key={index}>{noteItem.description}</Text>
            ))}
        </VStack>
    </VStack>
  )
}

export default Menu