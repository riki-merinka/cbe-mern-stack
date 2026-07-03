import jwt from "jsonwebtoken"

function authMIddleware(req,res,next){
    const token=req.cookies["CBE-cookie"]
    if(!token){
        return res.status(401).send("please login first")
    }
    try {
       
        let decoded=jwt.verify(token,"mmm")
        // console.log(decoded)
        req.id=decoded.id
        next()

    } catch (error) {
        return res.status(400).json({message:error})
        
    }
    

}
export default authMIddleware