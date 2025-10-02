import { createContext, useContext, useState, useEffect } from "react";
import { is_authenticated } from "../endpoints/api";
import { login, register } from "../endpoints/api";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext()


export const AuthProvider = ({children}) => {
    const [authenticated, setAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)
    const nav = useNavigate()

    const get_authenticated = async()=>{
        try{
            const response = await is_authenticated()
            setAuthenticated(response)
        }catch{
            setAuthenticated(false)
        }finally{
            setLoading(false)
        }
    }

    const login_user =async(username,password) => {
        const response = await login(username,password)
        if(response){
            setAuthenticated(true);
            nav('/menu')
            
        }
    }

    const register_user = async(username, email, password, cpassword) => {
        if(password === cpassword){
            await register(username, email, password)
            alert('Successfully User created')
        }else{
            alert('password does not match')
        }
        console.log(username,email,password,cpassword)
    }

    useEffect(()=>{
        get_authenticated()
    },[window.location.pathname])

    return(
        <AuthContext.Provider value={{ authenticated, loading, login_user, register_user }}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => useContext(AuthContext)