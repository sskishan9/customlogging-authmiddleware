const authMiddleware = (req,res,next)=>{
    const token = req.headers["authorization"];

    if(!token){
        res 
        .status(401)
        .json({
            message:"No Token Provided. Access Denied....."
        })
    }

    if(token!="mysecrettoken123"){
        res 
        .status(403)
        .json({
            message:"Invalid Token. Please Check your Token"
        })
    }
    console.log("Authenticated Successfully");
    next();
}

module.exports=authMiddleware;