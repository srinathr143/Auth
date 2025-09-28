import axios from 'axios'

const BASE_URL = 'http://127.0.0.1:8000/'
const LOGIN_URL = `${BASE_URL}api/token/`
const NOTE_URL = `${BASE_URL}getdata/`
const REFRESH_URL = `${BASE_URL}api/token/refresh/`

export const login = async(username,password) =>{
    const response  = await axios.post(LOGIN_URL,
        {username:username, password:password},
        { withCredentials : true}
    )
    return response.data.success
}

export const refresh_token = async() => {
    const response = await axios.post(REFRESH_URL,
        {},
        {withCredentials:true}
    )
    return response.data.refreshed
}


export const get_note = async()=>{
    try{
        const response = await axios.get(NOTE_URL,
        {withCredentials:true}
    )
    return response.data
    }catch(error){
       return call_refresh(error,axios.get(NOTE_URL, {withCredentials:true}))
    }
    
}
const call_refresh = async(error, func) => {
    if (error.response && error.response.status === 401){
        const token_refreshed = await refresh_token()
        if(token_refreshed){
            const retryRefreshed = await func()
            return retryRefreshed.data
        }
    return False
}
}