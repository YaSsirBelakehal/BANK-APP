import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { CreditCard, RefreshCw, Plus } from "lucide-react"
import axios from "../api/axios"

const MyCard = () => {

  

  const [card, setCard] = useState(null)
  const [flipped, setFlipped] = useState(false)
  const [msg, setMsg] = useState("")

  const user = typeof window !== "undefined" && localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null

  const getCard = async()=>{
    try{
      const {data} = await axios.get("/card")
      setCard(data)
      setMsg("")
    }catch(err){
      setCard(null)
      setMsg("")
    }
  }

  const createCard = async()=>{
    try{
      const {data} = await axios.post('/card')
      setCard(data)
      setMsg("")
    }catch(err){
      setMsg(err.response?.data?.message || "The card was successfully created")
    }
  }

  useEffect(()=> {getCard()},[])

  const formatCardNumber = (num)=>{
    if(!num) return "---- ---- ---- ----"
    return num.replace(/\s?/g, "").replace(/(\d{4})/g, "$1 ").trim()
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start
pt-40 bg-linear-to-br from-[#0a0f1f] via-[#1a237e] to-[#3f51b5] relative overflow-hidden">
      <div className="w-full max-w-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-2xl font-extrabold flex items-center gap-3">
            <CreditCard/> My virtual card

          </h2>

          <div className="flex gap-2">
            <button onClick={getCard} className="flex items-center gap-2 bg-white/10
            hover:bg-white/20 text-white px-3 py-2 rounded-md" title="Update">
              <RefreshCw size={16}/>Update

            </button>

            <button onClick={createCard} className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500
            text-black px-3 py-2 rounded-md" title="Create a card">
              <Plus size={16}/>Create

            </button>

          </div>

        </div>

        <div className="relative perspective-distant">
          <motion.div onClick={()=>setFlipped((s)=> !s)} animate={{rotateY:flipped ? 180 : 0}}
          transition={{duration:0.7}} style={{transformStyle:"preserve-3d"}}
          className="cursor-pointer select-none">

            <div className="relative rounded-2xl p-6 text-white h-64 bg-linear-to-r from-indigo-600
            via-purple-600 to-pink-500 shadow-2xl"
            style={{backfaceVisibility:"hidden", transform:"rotateY(0deg)"}}>

              <div className="flex items-center gap-3 h-12">
                <div className="flex items-center gap-3">
                  <svg width="26" height="18" viewBox="0 0 48 32" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="8" fill="white" opacity="0.9"/>
                    <circle cx="32" cy="16" r="8" fill="white" opacity="0.6"/>

                  </svg>

                </div>

                <div className="text-sm text-white/90">NeoBank - VISA</div>

              </div>

              <div className="text-right text-xs">
                <div className="text-white/80">Validity</div>
                <div className="font-semibold">{card?.expiryDate ?? "--/--"}</div>

              </div>

               <div>
              <div className="text-2xl tracking-widest font-mono">
                {formatCardNumber(card?.cardNumber)}

              </div>

            </div>

            <div className="mt-6 flex justify-between items-end">
              <div className="text-sm">
                <div className="text-white/80">User</div>
                <div className="font-semibold">{user?.name ?? user?.email ?? "User"}</div>

              </div>
              <div className="text-right text-sm">
                <div className="text-white/80">Card Balance</div>
                <div className="font-bold text-lg">${card?.balance?.toFixed(2) ?? "0.00"}</div>

              </div>

            </div>

            </div>

           

            <div className="absolute -bottom-8 -left-12 w-40 h-40 bg-white/5 rounded-full blur-3xl"/>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"/>

            {/*Back */}

            <div className="absolute top-0 left-0 w-full rounded-2xl p-6 text-black h-64 bg-linear-to-r
            from-gray-200 to-gray-300 shadow-2xl"
            style={{backfaceVisibility:"hidden", transform:"rotateY(180deg)"}}>

              <div className="h-10 bg-black/85 rounded-sm"/>

              <div className="mt-4 flex justify-between items-center">
                <div className="w-2/3">
                <div className="text-xs text-gray-700 mb-1">CVV / Verification Code</div>
                <div className="bg-white p-2 rounded-md w-max font-mono
                tracking-widest">{card?.cvv ?? "*"}</div>

                </div>

                <div className="text-right text-xs">
                  <div className="text-gray-600">Expired</div>
                  <div className="font-semibold">{card?.expiryDate ?? "--/--"}</div>

                </div>

              </div>

              <div className="mt-6 text-sm text-gray-600">
                <div className="mb-2 font-medium">Safety Notes</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Do not share card number or CVV with anyone.</li>
                  <li>Use the card for trials only.</li>

                </ul>

              </div>

              <div className="absolute bottom-3 right-4 text-xs text-gray-500">NeoBank - 2025</div>

            </div>

          </motion.div>

          {msg && (
            <div className="mt-4 text-center text-sm text-green-300">{msg}</div>
          )}

          <div className="mt-6 text-sm text-white/80">
          Tap the card to turn it over and view the details

          </div>

        </div>

      </div>
    </div>
  )
}

export default MyCard
