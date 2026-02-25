import Transaction from "../models/Transaction.js"
import User from "../models/User.js"
import Notification from "../models/Notification.js"

export const transfer = async(req,res)=>{
    const {receiverEmail, amount} = req.body

    try{
        const sender = await User.findById(req.user._id)
        const receiver = await User.findOne({email:receiverEmail})
        if(!receiver) return res.status(404).json({message:"The recipient is not found"})
            if(sender.balance < amount) return res.status(400).json({message:"Insufficient balance"})

                sender.balance -= Number(amount)
                receiver.balance += Number(amount)

                await sender.save()
                await receiver.save()


                await Transaction.create({
                    user:sender._id,
                    type: "transfer",
                    amount,
                    receiver:receiver.email
                })

                await Notification.create({
                    user:receiver._id,
                    title:"Incoming Transfer",
                    message:`You have received a transfer of $${amount} from ${sender.name || sender.email}`
                })


                await Notification.create({
                    user:sender._id,
                    title:"Transfer Successful",
                    message:`You have successfully sent $${amount} to ${receiver.name || receiver.email}`
                })

                res.json({success:true, message:"Money sent successfully"})

    }catch(err){
        console.error("Transfer Error",err)
        res.status(500).json({success:false, message: err.message})
    }
}