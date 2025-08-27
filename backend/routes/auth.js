import express from "express"
const router=express.Router();
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import jwt from "jsonwebtoken";



//Register
router.post("/register",async(req,res)=>{
    const {username,email,password}=req.body;
    try{
        if(!username || !email || !password){
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const userExists=await User.findOne({email});
        if(userExists){
            return res.status(400).json({messgae:"user already exist"});
        }
        const user=await User.create({username,email,password});
        const token=generateToken(user._id);
        res.status(201).json({
            id:user._id,
            username:user.username,
            email:user.email,
            token
        })

    }catch(error){
        res.status(500).json({message:"SErver error"});

    }
});


//Login

router.post("/login",async(req,res)=>{
    const {email,password}=req.body;

    try{
         const user=await User.findOne({email});
        if(!user || !(await user.matchPassword(password))){
        return res.status(401).json({message:"Invalid credentials"})
        }
           const token=generateToken(user._id);
        res.json({
            id:user._id,
            username:user.username,
            email:user.email,
            token,
        });


    }catch(error){
        res.status(500).json({message:"Server error"});
       
    }
});

//me
router.get("/me",protect,async(req,res)=>{
    res.status(200).json(req.user)
})


// Generate jwt
const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"});
}


export default router;