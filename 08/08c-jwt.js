import jwt from "jsonwebtoken"
let secret = "fgdfgfdgfgdgfgdg"
let data = {a: 1}
let verified = ""

let signed=jwt.sign(data,secret,{expiresIn:"10s"})

try {
    verified=jwt.verify(signed,secret)
} catch (e) 
{
 console.log(e)   
}