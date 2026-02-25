import Card from "../models/Card.js"
import User from "../models/User.js"
import Transaction from "../models/Transaction.js"
import Notification from "../models//Notification.js"


export const depositToCard = async(req,res)=>{
    const {amount} = req.body

    try{
        const card = await Card.findOne({user:req.user._id})
        if(!card) return res.status(404).json({message:"No card found"})
            card.balance += Number(amount)
        await card.save()

        await Transaction.create({
            user:req.user._id,
            type:"deposit-card",
            amount,
            receiver:card.cardNumber
        })
        await Notification.create({
            user:req.user._id,
            title:"Deposit process",
            message:`A deposit of $${amount} has been successfully added to your card`
        })

        res.json({
            success:true,
            message:"The deposit to the card was successful",
            cardBalance: card.balance
        })
    }catch(err){
        console.error("Deposit Card Error:",err)
        res.status(500).json({success:false, message:err.message})
    }
}

export const withdrawFromCard = async(req,res)=>{
    const {amount} = req.body

    try{
        const card = await Card.findOne({user:req.user._id})
        if(!card) return res.status(404).json({message:"No card found"})
            if(card.balance < amount)
                return res.status(400).json({message:"Insufficient card balance"})
            card.balance -= Number(amount)
            await card.save()

            await Transaction.create({
                user:req.user._id,
                type:"withdraw-to-card",
                amount,
                receiver:card.cardNumber
            })

            await Notification.create({
                user:req.user._id,
                title:"Withdraw process",
                message:`An amount of $${amount} has been withdrawn from your card`
            })
            res.json({
                success:true,
                message:"The card withdraw was successful",
                cardBalance: card.balance
            })
    }catch(err){
        console.error("Withdraw Error:",err)
        res.status(500).json({success:false, message:err.message})
    }
}


export const getCardBalance = async(req,res)=>{
    try{
        const card = await Card.findOne({user:req.user._id})
        if(!card) return res.status(404).json({message:"No card found"})
            res.json({balance:card.balance, cardNumber:card.cardNumber})
    }catch(err){
        console.error("Get Card Balance Error:",err)
        res.status(500).json({success:false, message:err.message})
    }
}

export const transferToCard = async(req,res)=>{
    const {amount} = req.body

    try{
        const user = await User.findById(req.user._id)
        const card = await Card.findOne({user:req.user._id})
        if(!card) return res.status(404).json({message:"No card found"})
            if(user.balance < amount) return res.status(400).json({message:"Insufficient account balance"})
                user.balance -= Number(amount)
                card.balance += Number(amount)
            await user.save()
            await card.save()

            await Transaction.create({
                user:req.user._id,
                type:"transfer-to-card",
                amount,
                receiver:card.cardNumber
            })

            await Notification.create({
                user:req.user._id,
                title:"Internal transfer",
                message:`$${amount} has been transferred from your account to your card`
            })
            res.json({
                success:true,
                message:"The amount was successfully transferred to the card",
                userBalance:user.balance,
                cardBalance:card.balance
            })

    }catch(err){
        console.error("Transfer To Card Error:",err)
        res.status(500).json({success:false, message:err.message})
    }
}


export const transferToAccount = async(req,res)=>{
    const {amount} = req.body

    try{
        const user = await User.findById(req.user._id)
        const card = await Card.findOne({user:req.user._id})
        if(!card) return res.status(404).json({message:"No card found"})
            if(card.balance < amount) return res.status(400).json({message:"Insufficient card balance"})
                user.balance -= Number(amount)
                card.balance += Number(amount)
                await user.save()
                await card.save()

                await Transaction.create({
                user:req.user._id,
                type:"transfer-to-account",
                amount,
                receiver:user.email
            })

            await Notification.create({
                user:req.user._id,
                title:"Internal transfer",
                message:`$${amount} has been transferred from your card to main account`
            })
            res.json({
                success:true,
                message:"The amount has been transferred to the main account",
                userBalance:user.balance,
                cardBalance:card.balance
            })

    }catch(err){
        console.error("Transfer To Account Error:",err)
        res.status(500).json({success:false, message:err.message})
    }
}