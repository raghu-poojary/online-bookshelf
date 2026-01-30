import jwt from 'jsonwebtoken';
import config from '../config.js';
import User from '../model/user.model.js';

const userMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    
    const user = await User.findById(decoded.id).select("-password"); // 

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; 
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is not valid" });
  }
};

export default userMiddleware;
