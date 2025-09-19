/*import jwt from "jsonwebtoken"

const authMiddleware = async(req,res,next)=>{
    const {token} = req.headers;
    if(!token){
        return res.json({success:false,message:"not authorixed login again"})
    }
    try{
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();

    }catch(error){
        console.log(error)
        res.json({success:false,message:"ERROR"})

    }

}

export default authMiddleware*/
import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.status(401).json({ success: false, message: "Not authorized. Login again" });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // ✅ Safely ensure req.body exists
        if (typeof req.body !== 'object' || req.body === null) {
            req.body = {};
        }

        req.body.userId = token_decode.id;
        next();

    } catch (error) {
        console.error("Token verification error:", error);
        res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};

export default authMiddleware;
