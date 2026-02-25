import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import { AdminAuthContext } from "../context/AdminAuthContext"

const Register = () => {

  const [name, setName] = useState("")  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const {register} = useContext(AdminAuthContext)

  const navigate = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault()
    try{
      await register(name, email, password)
      navigate('/')
    }catch(err){
      alert(err.response?.data?.message || "Error during registration")
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br
    from-indigo-600 to-purple-700 text-white">
      <form onSubmit={handleSubmit} className="bg-white/10 p-10 rounded-2xl shadow-2xl backdrop-blur-lg w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Register a new supervisor</h2>

      <input placeholder="Full Name" value={name} onChange={(e)=>setName(e.target.value)}
      className="w-full mb-3 p-3 rounded bg-white/20 text-white placeholder-gray-300" required />
    
      <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}
      className="w-full mb-3 p-3 rounded bg-white/20 text-white placeholder-gray-300" required />

      <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}
      className="w-full mb-4 p-3 rounded bg-white/20 text-white placeholder-gray-300" required />

      <button type="submit" className="w-full bg-yellow-400 text-black py-3 rounded font-bold">
          Register
      </button>

      <p className="text-sm text-white/80 mt-4 text-center">
      Do you have an account? <Link to="/login" className="underline">Login</Link>

      </p>
      

      </form>
      
    </div>
  )
}

export default Register
