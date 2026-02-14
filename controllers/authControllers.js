import User from "../models/user.js";
import jwt from "jsonwebtoken";

async function registerUser(req, res) {
  const { name, email, password } = req.body;
  
  //if email is already exist then print this msg
  const isUserExist = await User.findOne({email})

  if(isUserExist) {
    return res.status(409).json({
        message : "User already exist"
    })
  }
  
  const user = await User.create({
    name,
    email,
    password,
  });


  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token",token);

  res.status(201).json({
    message: "User registeres succesfully",
    user
    
  })
  //jwt.sign() method hi token create krke degi
  //isko do chizo ki requirment hoti hai
  //1.jis user ke liye token create krna hai us user ka data (data unique hona chaiye)
  //2.jwt secret
  //jwtsecret.com search krna hai thoda scroll krne pr ek btn hai genrate name ka ek random se value milegi copy krke ,, iska variable craete krnege env file me fr ise yha use krnege
}

export default { registerUser };

