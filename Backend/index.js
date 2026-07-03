import express from "express"
import cookieParser from "cookie-parser"
import jwt from "jsonwebtoken"
import middleware from "./midllewares/authMidllewares.js"
import dotenv from "dotenv"
import DB from "./config/dbConfig.js"
import { Account } from "./models/accountModels.js"
import { Transaction } from "./models/transactionModel.js"
import authMIddleware from "./midllewares/authMidllewares.js"
import cors from "cors"
import multer from "multer"
import path from "path"
import { fileURLToPath } from 'url'

const __filename=fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
console.log(__dirname)

dotenv.config()
const app=express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))


DB()

// configuration for file upload
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,path.join(__dirname,"/uploads"))
    },
    filename:(req,file,cb)=>{
        const uniqueSuffix=Date.now()
        const ext=path.extname(file.originalname)
        cb(null,file.originalname + uniqueSuffix + ext)
    }
})
const upload = multer({ storage: storage })

app.post("/api/fileAccount", upload.single('file'),(req,res )=> {
    console.log(req.file)
    return res.status(200).send("file upload")
 })
// let accounts=[]

app.post("/api/createAccount",upload.single("file"),async(req,res)=>{
    console.log(req.id)
    const {fullName,phone,balbance,accountNumber,pin,Status}=req.body
    const data=req.body
    let account=await Account.findOne({$or:[{phone:data.phone},
        {accountNumber:data.accountNumber}]
}) 
    if(account){
        return res.status(400).send({message:"account alredy exist"})
    }
     const bookName=req.file.filename
    let  newAccount=await Account.create({
        ...req.body,book:bookName
    })
    return res.status.send(newAccount)
})
app.get("/api/books/:accountNumber",authMIddleware,async(req,res)=>{
    const accountNumber=req.params.accountNumber
    const account = await Account.findOne({accountNumber:accountNumber})
    if(!account) {
        return res.status(404).send({message:"account not found"})
    }
      const filePath= path.join(__dirname,"/uploads" + account.book)
    return res.status(200).sendFile(filePath)
    })
app.get("/api/account",async(req,res)=>{
    let accountNumber=req.params.accountNumber
    let account=await Account.findOne({accountNumber:accountNumber})
    if(!account){
        return res.status(404).send("Account not exist")
      }
    res.status(200).send(account)
    console.log(req.params)
    console.log(req.query)
})

app.get("/api/accounts",async(req,res)=>{
     let accounts=await Account.find().select("-pin -balance")
    return res.status(200).send({accounts:accounts})
})
app.post("/api/login",async(req,res)=>{
    try {
        const {phone,pin}=req.body
    // find user by phone
    let user=await Account.findOne({phone:phone})
    if(!user){
        return res.status(401).send({error:"user not found"})
    }
    if(user.status!="open"){
        return res.status(403).send({error:"your account is locked"})
    }
    if(pin!=user.pin){
        return res.status(401).send({error:"invalid pin"})
    }
    // let token=jwt.sign(payload,secrateKey,expire date)
    let token=jwt.sign({id:user._id},process.env.SECRETE_KEY,{expiresIn:"7d"})
    let accessToken=jwt.sign({id:user._id},process.env.ACCESS_KEY,{expiresIn:"15m"})
   res.cookie("CBE-cookie",token,{maxAge:7*24*60*60*1000,httpOnly:true,secure:true,path:"/"})
     return res.status(201).json({message:"login sucsess",fullName:user.fullName,accessToken:accessToken,
        accountNumber:user.accountNumber,balance:user.balance})
     } catch (error) {
        return res.status(500).send(error.message)

    }
})
app.post("/api/logout",(req,res)=>{
    res.clearCookie("CBE-cookie")
    return res.status(200).json({message:"Logged out successfully"})
})
// transaction
app.post("/api/confirmation",authMIddleware,async(req,res)=>{
    const senderId=req.id
    try {
        const {receiverAccount,amount,reason}=req.body
        const receiver=await Account.findOne({accountNumber:receiverAccount})
        console.log(receiver)
        if(!receiver){
            return res.status(404).json({error:"account not exist"})
        }
        const sender=await Account.findById(senderId)
        if(sender.balance -amount < 100){
            return res.status(400).send({error:"insufficient balance"})
        }
        return res.status(200).json({receiverName:receiver.fullName})

    } catch (error) {
        console.log(error)

       return res.status(500).send("something went wrong") 
    }
})

app.post("/api/createTransaction",authMIddleware,async(req,res)=>{
    const senderId=req.id
    const {receiverAccount,amount,reason}=req.body
    if(amount<=0){
        return res.status(400).send({message:"amount can't be bellow zero"})
    }
    // check sender balance
     const senderAccount=await Account.findById(senderId)
     if(senderAccount.status!="open")
        return res.status(400).send("your accoun is locked")
     if(senderAccount.balance-amount<100){
         return res.status(403).send({message:"insufficent amount"})
     }
     let receiver=await Account.findOne({accountNumber: receiverAccount}) 
     if(receiver==null){
        return res.status(404).send({message:"Account invalid"})

     }
       // recevier old+amount
       //sender old-amount
     receiver.balance=receiver.balance+ Number(amount)
     senderAccount.balance=senderAccount.balance- Number(amount)
     
     await Promise.all([
        senderAccount.save(),
        receiver.save()
     ])
     await Transaction.create({referenceNumber:543,amount,senderId,receiverId:receiverAccount._id,reason})
    //  res.status(200).sendFile("C:/Users/usmi.NEJAT/Desktop/New folder/regular/Backend/Uplodes/image.PNG")
      return res.status(200).send("Transfer sucsses")
})
app.get("/api/viewTransaction",authMIddleware,async(req,res)=>{
    const senderId=req.id
    let view=await Transaction.find({$or:[
        { senderId:senderId},
        { receiverId:senderId}
        
    ]})
    if(!view){
        return res.status(404).send("Transaction not found")
    }
    return res.status(200).send(view)
})
app.get("/api/viewDate",authMIddleware,async(req,res)=>{
    const senderId=req.id
    let dateView=await Transaction.find({
        createdAt:{
            $gte:new Date("2026-04-10T07:28:14.724Z"),
            $lt:new Date("2026-04-17T07:28:14.724Z")
        }
    })
    if(!dateView){
        return res.status(400).send("No transaction in this date")
    }
    return res.status(200).send(dateView)
})

const PORT=3000
app.listen(PORT,()=>{

})
