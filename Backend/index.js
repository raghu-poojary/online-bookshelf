import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import orderRoute from "./route/order.route.js";

import { v2 as cloudinary } from 'cloudinary';
import fileUpload from "express-fileupload";
import cookieParser from "cookie-parser";

const app = express();

app.use(
    cors({
      origin: "http://localhost:5173", // This is your frontend URL
      credentials: true, // Allows sending cookies/auth headers
    })
  );
app.use(express.json());
app.use(cookieParser());
app.use(
    fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

dotenv.config();



const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;


// connect to mongoDB
try {
    await mongoose.connect(URI, { });
    console.log("Connected to mongoDB");
} catch (error) {
    console.log("Error: ", error);
}

// defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);
app.use("/order", orderRoute);

//cloudinary configuration code
cloudinary.config({ 
    cloud_name: process.env.cloud_name, 
    api_key: process.env.api_key, 
    api_secret: process.env.api_secret 
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});