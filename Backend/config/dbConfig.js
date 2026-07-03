import mongoose from "mongoose";

function DB(){
    mongoose.connect('mongodb://localhost:27017/CBE')
    .then(()=>console.log('Connected'))
}

export default DB