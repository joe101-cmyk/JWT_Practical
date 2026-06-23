import jwt from "jsonwebtoken";
import { Token_Access_user_secret_key, Token_refresh_expire } from "../config/config.service.js";

export const Create_Access_Token = (user_Id) =>{
    return jwt.sign({user_Id},Token_Access_user_secret_key,{
        expiresIn:"1h"
    })
}


export const Create_Refresh_Token = user_Id =>{
    return jwt.sign({user_Id},Token_refresh_expire,{
        expiresIn:"1h"
    })
}



export const Send_Access_Token = (res,req,Token_Access_user_secret_key)=>{
    res.send({
        Token_Access_user_secret_key,
        email:req.body.email
    })
}


export const Send_Refresh_Token = (res,req,Token_refresh_expire)=>{
    res.send({
        Token_refresh_expire,
        email:req.body.email
    })
}



