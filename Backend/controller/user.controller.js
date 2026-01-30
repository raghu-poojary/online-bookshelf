import User from "../model/user.model.js";
import { z } from "zod";
import bcryptjs from "bcryptjs";
import {Purchase} from "../model/purchase.model.js"
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import config from "../config.js";
import Book from "../model/book.model.js";
dotenv.config(); 


export const signup = async(req, res) => {
    try {
        const { fullname, email, password } = req.body;

        //server side email password validation using zod
        const userSchema = z.object({
            fullname: z.string().min(3, "Fullname must be at least 3 characters"),
            email: z.string().email("Email must be a valid email"),
            password: z.string().min(6, "Password must be at least 6 characters"),
            });

        const validateData = userSchema.safeParse(req.body);
        if (!validateData.success) {
            return res.status(400)
            .json({errors: validateData.error.issues.map(err => err.message)});
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashPassword = await bcryptjs.hash(password, 10);
        const createdUser = new User({
            fullname: fullname,
            email: email,
            password: hashPassword,
        });
        await createdUser.save();
        res.status(201).json({
            message: "User created successfully",
            user: {
                _id: createdUser._id,
                fullname: createdUser.fullname,
                email: createdUser.email,
            },
        });
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const login = async(req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        const isMatch = await bcryptjs.compare(password, user.password);
        if (!user || !isMatch) {
            return res.status(400).json({ message: "Invalid username or password" });
        } 
        
        //jwt code
        const token = jwt.sign({
            id: user._id,
        }, config.JWT_SECRET,
            {expiresIn: "7d"}
        );
        const cookieOptions={
            expires: new Date(Date.now() + 24 * 60 * 60 *1000), //1day
            httpOnly:true,
            secure:process.env.NODE_ENV ==="production", // true for https only
            sameSite:"strict",
        }
        res.cookie("jwt",token, cookieOptions);
        
        
            res.status(200).json({
                message: "Login successful",
                user: {
                    _id: user._id,
                    fullname: user.fullname,
                    email: user.email,
                },token,
            });
        
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
export const logout = async (req, res) => {
    try {
        if(!req.cookies.jwt){
            return res.status(401).json({message: "You are not logged in" })
        }
        res.clearCookie("jwt");
        res.status(200).json({message: "Logged out successfully"});
    } catch (error) {
       res.status(500).json({errors: "Error in logout"});
       console.log("Error in logout", error); 
    }
}

export const purchases = async (req, res) => {
    try {
        const purchased = await Purchase.find({ user: req._id || req.user._id }).populate("book");

      // Group purchases by book and count quantity
      const purchaseMap = new Map();
      
      purchased
        .filter(p => p.book) // skip if book was deleted
        .forEach(p => {
          const bookId = p.book._id.toString();
          if (purchaseMap.has(bookId)) {
            // Increment quantity and update latest purchase date
            const existing = purchaseMap.get(bookId);
            existing.quantity += 1;
            // Keep the latest purchase date
            if (new Date(p.createdAt) > new Date(existing.purchaseDate)) {
              existing.purchaseDate = p.createdAt;
              existing._id = p._id; // Use latest purchase ID
            }
          } else {
            // First purchase of this book
            purchaseMap.set(bookId, {
              _id: p._id,
              bookId: bookId,
              purchaseDate: p.createdAt,
              book: p.book,
              quantity: 1,
            });
          }
        });
  
      // Convert map to array
      const mergedPurchases = Array.from(purchaseMap.values());
  
      res.status(200).json({ purchases: mergedPurchases });
    } catch (error) {
      console.error("Error in purchase", error);
      res.status(500).json({ errors: "Error in purchases" });
    }
  };
  

  
  
  
  