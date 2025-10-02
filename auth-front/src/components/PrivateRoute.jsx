import { Heading } from "@chakra-ui/react"
import { useAuth } from "../contexts/useAuth"
import { Navigate } from "react-router-dom"



const PrivateRoute = ({ children }) => {
    const { authenticated, loading } = useAuth()

    if(loading){
        return <Heading>Loading..</Heading>
    }
    if(authenticated){
        return children
    }else{
        return <Navigate to='/login' replace/>
    }
}

export default PrivateRoute;