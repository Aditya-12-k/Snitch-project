import jwt from "jsonwebtoken";
import {config} from "../config/config.js";
import User from "../models/user.model.js";

// verify the jwt cookie and attach the matching user to the request.
export const authenticateUser = async (req,res,next)=>{
    const token = req.cookies?.token;
    if(!token){
        return res.status(401).json({
            success:false,
            message:"Unauthorized",
        });
    }
    let decoded; 
    try{
        decoded = jwt.verify(token,config.JWT_SECRET);
    }catch(error){
        // invalid or expired token are authentication failures;
        if(error instanceof jwt.JsonWebTokenError){
            return res.status(401).json({
                success:false,
                message:"Unauthorized",
            });
        }
        // forward unexpected errors to the global error handler
        return next(error)
    }
    if(
        typeof decoded !==  "object" || 
        decoded === null || 
        typeof decoded.id !== "string"
    ){
        return res.status(401).json({
            success:false,
            message:"Unauthorized",
        });
    }
    const user  = await User.findById(decoded.id);
    if(!user){
        return res.status(401).json({
            success:false,
            message:"Unauthorized",
        });
    }
    // controller can use the verified user without reading the cookie again.
    req.user = user;
    return next();
};

// allow only authenticated sellers to continue to seller only
export const authorizeSeller = (req,res,next)=>{
    // this guard expects authenticateUser to have already set req.user
    if(!req.user){
        return res.status(401).json({
            success:false,
            message:"Unauthorized",
        });
    }
    // A signed-in buyer is authenticated but doesn't have seller access
    if(req.user.role !== "seller"){
        return res.status(403).json({
            success:false,
            message:"Forbidden",
        });
    }
    return next();
};