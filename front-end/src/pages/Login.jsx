import { useForm } from "react-hook-form"
import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Lock, Mail, LogIn } from "lucide-react"
import { AuthContext } from "../context/AuthContext"


const Login = () => {

  const {login, user} = useContext(AuthContext)
  const { register, handleSubmit, formState: { isSubmitting, errors }} = useForm()
  const navigate = useNavigate()

  useEffect(()=>{
    if(user){
      navigate("/")
    }
  },[user, navigate])

  const onSubmit = async(data)=>{
    await login(data.email, data.password)
    navigate("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br
    from-[#0b0020] via-[#b38bff] p-25">

      <motion.div initial={{opacity:0, y:40}} animate={{opacity:1, y:0}}
      transition={{duration:1}} className="w-full max-w-md bg-white/10 backdrop-blur-2xl
      border border-white/20 rounded-2xl shadow-2xl p-8 text-white" >
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}}
      transition={{duration:0.8}} className="text-center mb-10">
        <div className="w-20 h-20 mx-auto bg-linear-to-br from-yellow-400 to-purple-600
        rounded-full flex items-center justify-center shadow-lg mb-4">
          <LogIn size={36}/>

        </div>
        <h2 className="text-3xl font-extrabold tracking-wide">Login</h2>
        <p className="text-gray-300 mt-2">Welcome to the secure NeoBank system</p>

        </motion.div>

        {/*Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Mail className="text-yellow-300" size={18}/>
              <label className="text-sm text-gray-200">Email</label>

            </div>

            <input {...register("email", {required:true})} type="email" placeholder="example@gmail.com"
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20
            text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-400
            outline-none" />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lock className="text-yellow-300" size={18}/>
              <label className="text-sm text-gray-200">Password</label>

            </div>

              <input {...register("password", {required:true})} type="password" placeholder="********"
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20
            text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-400
            outline-none" />
            
          </div>


          <motion.button whileHover={{scale:1.05}} type="submit" disabled={isSubmitting}
          className="w-full bg-linear-to-r from-purple-600 to-pink-500 hover:from-purple-500
          hover:to-yellow-400 text-white py-3 rounded-xl font-bold shadow-lg transition">

            {isSubmitting ? "Logging in..." : "Login"}

          </motion.button>

        </form>

        <motion.div initial={{width:0}} animate={{width:"100%"}}
        transition={{duration:1, delay:0.4}} className="h-0.5 bg-linear-to-r from-yellow-400 via-pink-500
        to-purple-600 mt-10 rounded-full"/>

        <div className="text-center mt-6 text-gray-500 text-sm">
          <p>© 2025 NeoBank - Smart ans secure banking system</p>

        </div>

      </motion.div>
      
    </div>
  )
}

export default Login
