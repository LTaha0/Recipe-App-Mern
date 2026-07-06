import { Router } from "express";
import { User } from "../schema/User.schema.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const userRouter=Router()

userRouter.post('/register',async(req,res)=>{
  const {email , password}=req.body
  if(!email||!password){
    return res.status(400).json({message:"email or password required"})
  }
  let user=await User.findOne({email})
  if(user){
    return res.status(400).json({message:"User already In "})
  }
  const hashPassword=await bcrypt.hash(password,8)
  const newUser=new User({
    email,
    password:hashPassword
  })
  await newUser.save()
  let token=jwt.sign({email,id:newUser._id},process.env.SECRET_KEY,{expiresIn:'1w'})
  return res.status(201).json({message:"User Registerd successfully",token,user:newUser})
})
userRouter.post('/signin',async(req,res)=>{
  const {email , password}=req.body
  if(!email||!password){
    return res.status(400).json({message:"email or password required"})
  }
  let user=await User.findOne({email})
  if(user && await bcrypt.compare(password,user.password)){
     let token=jwt.sign({email,id:user._id},process.env.SECRET_KEY,{expiresIn:'1w'})
     return res.status(200).json({message:"User signed in successfully",token,user})
  }
  return res.status(400).json({message:"Invalid email or password"})
})
userRouter.get('/:id',async(req,res)=>{
  const {id}=req.params
  let user=await User.findById(id)
  if(!user){
    return res.status(404).json({message:"User not found"})
  }
  return res.status(200).json({user})
})