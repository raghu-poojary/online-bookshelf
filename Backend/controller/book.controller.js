import Book from "../model/book.model.js";
import { v2 as cloudinary } from 'cloudinary'; 
import { Purchase } from "../model/purchase.model.js";

export const getBook = async(req, res) => {
    try {
        const book = await Book.find({});
        res.status(200).json(book);
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json(error);
    }
};

export const uploadBook=async(req,res)=>{
    const adminId=req.adminId
    const {title,price,description,category,author}=req.body;

    try {
        if(!title || !price || !description || !category || !author){
            return res.status(400).json({message:"Please fill in all fields"})
        }      
        const {image}=req.files;
        if(!req.files || Object.keys(req.files).length===0){
            return res.status(400).json({message:"Please upload an image"})
        }
        const allowedFormat =["image/png", "image/jpeg"]
        if(!allowedFormat.includes(image.mimetype)){
            return res.status(400).json({message:"Please upload a valid image format"})
        }

        //cloudinary code
        const cloud_response= await cloudinary.uploader.upload(image.tempFilePath);
        if(!cloud_response || cloud_response.error){
            return res.status(400).json({message:"Failed to upload image to cloudinary"})
        }

        const bookData={
            title:title,
            price:price,
            image:{
                public_id:cloud_response.public_id,
                url:cloud_response.url,
            },
            description:description,
            category:category,
            author:author,
            creatorId: adminId
        } 
     const book = await Book.create(bookData)
     res.json({
        message:"Book uploaded successfully",
        book
     })
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Error uploading book"})
    }
};

export const updateBook= async(req,res)=>{
    const adminId=req.adminId
    const {bookId} = req.params;
    const {title,description,price,image,category,author} = req.body;
    try {
        const bookSearch = await Book.findById(bookId);
        if(!bookSearch){
            return res.status(404).json({message:"Book not found"})
        }
        const book = await Book.updateOne({
            _id:bookId,
            creatorId:adminId,
        },{
            title,
            description,
            price,
            image:{
                public_id: image?.public_id,
                url: image?.url,
                },
            category,
            author
        })
        res.status(201).json({message: "Book updated successfully",book})
    } catch (error) {
        res.status(500).json({errors:"Error in Book updating"})
        console.log("Error in Book updating.");
    }
};

export const deleteBook= async(req,res)=>{
    const adminId=req.adminId
    const {bookId}= req.params;
    try {
        const book = await Book.findOneAndDelete({
            _id:bookId,
            creatorId:adminId,
        });
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json({message: "Book deleted successfully"});
    } catch (error) {
        res.status(500).json({errors: "Error in book deleting"});
        console.log("Error in book deleting", error);
    }
};

export const bookDetails= async(req,res)=>{
    const {bookId} = req.params;
    try {
        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(404).json({error: "Book not found"});
        }
        res.status(200).json({book});
    } catch (error) {
        res.status(500).json({errors: "Error in getting book details"});
        console.log("Error in Book details", error);
    }
};


import Stripe from "stripe";
import config from "../config.js";
const stripe = new Stripe(config.STRIPE_SECRET_KEY)

export const buyBooks = async (req, res) => {
    try {
      const bookId = req.params.bookId;
      const userId = req.user;
      const { quantity = 1 } = req.body;
      const qty = parseInt(quantity) || 1;
  
      const book = await Book.findById(bookId);
      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }
  
      if (qty < 1) {
        return res.status(400).json({ message: "Quantity must be at least 1" });
      }
  
      const totalAmount = book.price * qty;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100),
        currency: "inr",
        payment_method_types: ["card"],
        metadata: {
          bookId: bookId,
          quantity: qty.toString(),
        },
      });
  
      res.status(200).json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      console.error("Buy Books Error: ", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  export const confirmPurchase = async (req, res) => {
    try {
      const userId = req.userId;
      const { bookId, paymentIntentId } = req.body;
  
      const book = await Book.findById(bookId);
      if (!book) return res.status(404).json({ message: "Book not found" });
  
      const existing = await Purchase.findOne({ user: userId, book: bookId });
      if (existing) return res.status(400).json({ message: "Already purchased" });
  
      const newPurchase = await Purchase.create({
        user: userId,
        book: bookId,
        paymentId: paymentIntentId,
        purchaseDate: new Date(),
      });
  
      res.status(201).json({ message: "Purchase recorded", purchase: newPurchase });
    } catch (err) {
      console.error("Confirm Purchase Error: ", err);
      res.status(500).json({ message: "Failed to confirm purchase" });
    }
  };
  
