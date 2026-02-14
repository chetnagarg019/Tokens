import express from "express";
const router = express.Router();
import jwt from "jsonwebtoken"; //verify krte hai ki token shoi hai ya nhi 

router.post("/posts",(req,res) => {
    const token = req.cookies.token //check krna ki token hai ya nhi 
   
    if(!token){
        return res.status(401).json({
            message : "Unauthorized"
        })
    }

    //verify
    try{

        jwt.verify(token,process.env.JWT_SECRET)
    }catch(error){

          return res.status(401).json({
            message : "token is invalid"
        })
    }


    res.send("post created succesfully");
    
}) 
export default router;  