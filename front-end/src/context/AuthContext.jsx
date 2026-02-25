import {createContext, useState, useEffect, Children} from "react"
import axios from "axios"

export const AuthContext = createContext()

export const AuthProvider = ({children})=>{
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Set your backend base URL here
  const BASE_URL = "http://localhost:4000/api"

    useEffect(()=>{
        const fetchUser = async()=>{
            try{
                const token = localStorage.getItem("token")
                if(!token) return setLoading(false)

                    const {data} = await axios.get(`${BASE_URL}/users/me`, {
                        headers:{Authorization: `Bearer ${token}`}
                    })
                    setUser(data)
            }catch(err){
                console.error(err)
            }finally{
                setLoading(false)
            }
        }
        fetchUser()
    },[])

    const login = async(email, password)=>{
        const {data} = await axios.post(`${BASE_URL}/auth/login`, {email, password})
        setUser(data)
        localStorage.setItem("user", JSON.stringify(data))
        localStorage.setItem("token", data.token)
    }

    const register = async(name, email, password)=>{
        const {data} = await axios.post(`${BASE_URL}/auth/register`, {name, email, password})
        setUser(data)
        localStorage.setItem("user", JSON.stringify(data))
        localStorage.setItem("token", data.token)
    }

    const logout = ()=>{
        setUser(null)
        localStorage.clear()
    }

    return(
        <AuthContext.Provider value={{user, setUser, login, register, logout, loading}}>
            {children}
        </AuthContext.Provider>
    )
}