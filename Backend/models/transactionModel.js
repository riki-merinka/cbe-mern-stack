import mongoose from "mongoose";

const transactionSchema=new mongoose.Schema({
    referenceNumber:{
        type:String,
        require:true,
        unique:true
    },
    amount:{
        type:Number,
        require:true
    },
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Account"

    },   
        
    
  receiverId:{
          type:mongoose.Schema.Types.ObjectId,
           ref:"Account"
  },
    fee:{
        type:Number,
        default:0.0
    },
    reason:{
       type:String,
        require:true, 
    }
},{timestamps:true})

// step 3 create model
 export const Transaction=mongoose.model("transaction",transactionSchema)