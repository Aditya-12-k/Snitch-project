import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { config } from "../config/config.js";

// create the jwt and send it in a proctected cookie, not in the response body
function sendTokenResponse(user,res,statusCode,message){
    const token = jwt.sign(
        {id:user._id.toString()},
        config.JWT_SECRET,
        {expiresIn:"7d"}
    );
    res.cookie("token",token,{
        httpOnly:true,
        secure:config.NODE_ENV==="production",
        sameSite:"lax",
        maxAge:7*24*60*60*1000,
    });
    // return only public user fileds; never include the password
    return res.status(statusCode).json({
        success:true,
        message,
        user:{
            id:user._id,
            email:user.email,
            contact:user.contact,
            fullname:user.fullname,
            role:user.role,
        },

    });
}

// register a buyer or seller after the route validator checks the input the input
export const register = async (req,res)=>{
    const {email,contact,password,fullname,isSeller} = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({
        $or:[{
            email:normalizedEmail
        },{contact}],
    });
    if(existingUser){
        return res.status(409).json({
            success:false,
            message:"User with this email or contact already exist",
        });
    }
    // the user model hashes the pasword in its pre-save hook
    const user = await User.create({
        email:normalizedEmail,
        contact,
        password,
        fullname,
        role:isSeller ? "seller":"buyer",
    });
    return sendTokenResponse(user,res,201,"User registered successfully")
};
//check credential and explicitly load the password hash for comparison
export const login = async (req,res)=>{
    const {email,password} = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({email:normalizedEmail}).select(
        "+password"
    );
    // Use one message for both cases so the response doesnt reveal which failed
    if(!user || !(await user.comparePassword(password))){
        return res.status(401).json({
            success:false,
            message:"Invalid email or password",
        });
    }
    return sendTokenResponse(user,res,200,"User logged in successfully");
}

// return the signed-in user public proflie authenticatUser sets re.user
export const getMe = (req,res)=>{
    const user = req.user;
    return res.status(200).json({
        success:true,
        message:"User fetched successfully",
        user:{
            id:user._id,
            email:user.email,
            contact:user.contact,
            fullname:user.fullname,
            role:user.role,
        },
    });
};