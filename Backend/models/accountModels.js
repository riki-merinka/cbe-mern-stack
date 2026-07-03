// step 1 import mongoose
import mongoose from "mongoose";

// step 2 create Schema
const accountSchema=new mongoose.Schema({
    fullName:{
        type:String,
        require:true
    },
    phone:{
        type:String,
        require:true,
        unique:true
    },
    balance:{
        type:Number,
        // min:100,
        default:100
    },
    accountNumber:{
        type:String,
        require:true,
        unique:true
    },
    pin:{
        type:String,
        require:true
   },
   status:{
    type:String,
    enum:["open","close"],
    default:"open"
   },
   book : {
    type:String
   }
    
    


},{timestamps:true})

// step 3 create model
export const Account=mongoose.model("account",accountSchema)
