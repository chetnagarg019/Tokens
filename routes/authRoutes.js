import express from "express";
const router = express.Router();
import authControllers from "../controllers/authControllers.js";

router.post("/register",authControllers.registerUser) // ye api nhi chlegi jb tk ise server.js me or nho bna lenge ek baar esliye server ko pta hi nhi hai koi api create bhi hui hai ya nhi 
//routes files ke andr hum logic nhi likh rhe hote hai logic likhne ke liye to hume ek alg folder create krna pdta hai jiska naam hai controleer

export default router;  