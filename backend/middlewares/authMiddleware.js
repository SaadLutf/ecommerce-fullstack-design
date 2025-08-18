import jwt from 'jsonwebtoken';

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify token 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    console.log("Decoded token:", decoded); 
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
// verify admin
export const isAdmin=(req,res,next)=>{
    if(req.user?.role!=='admin')
    {
        return res.status(403).json({message:"Forbidden: Admins only"});
    }
    next();
}
export const isSeller=(req,res,next)=>{
    if(req.user?.role!=='seller')
    {
        return res.status(403).json({message:"Forbidden: Seller only"});
    }
    next();
}