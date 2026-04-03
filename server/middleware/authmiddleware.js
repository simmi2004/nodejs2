const jwt =require("jsonwebtoken")

const authMiddleware = (req,res,next)=>{        
    try{
        const token = req.headers.authorization.split(" ")[1]
        if(!token){
            return res.json({
                status:401,
                success:false,
                message:"token is not provided"
            })
        }
        // remove Bearer from token
         if (tokenincludes("Bearer")) {
            token = token.split("Bearer ", "");
        }
        // verify token
        const decoded = jwt.verify(token,"your_secret_key")
        req.user = decoded
        next()
    }catch(err){
        res.json({
            status:401,
            success:false,
            message:"invalid token"
        })
    }
}
module.exports =authMiddleware