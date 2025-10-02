import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:8000/'
const LOGIN_URL = `${BASE_URL}api/token/`
const REFRESH_URL = `${LOGIN_URL}refresh/`
const GET_NOTE_URL = `${BASE_URL}getdata/`
const LOGOUT_URL = `${BASE_URL}logout/`
const Auth_URL = `${BASE_URL}authenticated/`
const REGISTER_URL = `${BASE_URL}register/`


export const login = async(username, password) => {
    try{
    await axios.post(LOGIN_URL,
        {username:username, password:password},
        {withCredentials:true}
    )
    return true
    }catch(err){
        return false
    }
}


export const refresh = async() => {
    const response = await axios.post(REFRESH_URL,
        {},
        {withCredentials:true}
    )
    return response.data.refreshed
}

export const call_refresh = async(err, func) => {
    if (err.response && err.response.status === 401){
        const  refresh_token = await refresh()
        if(refresh_token){
            const retry = await func()
            return retry.data
        }
        return false
    }
}

export const get_data = async() => {
    try{
        const response = await axios.get(GET_NOTE_URL,
            {withCredentials:true}
        )
        return response.data
    }catch(err){
        return call_refresh(err,axios.get(GET_NOTE_URL, {withCredentials:true}))
    }
}


export const logout = async() => {
    const response  = await axios.post(LOGOUT_URL,
        {},
        {withCredentials:true}
    )
    return response.data.success
}

export const is_authenticated = async() => {
    try{
        await axios.post(Auth_URL,{},{withCredentials:true})
        return true
    }catch(err){
        return false
    }
}

export const register = async(username, email, password) => {
    const response = await axios.post(REGISTER_URL,
        {username:username, email:email, password:password},
        {withCredentials:true}
    )
    return response.data
}