import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    price:{
        type: Number,
        required: true,
    },
    image:{
        public_id:{
            type: String,
            required: true
        },
        url:{
            type: String,
            required: true,
        }
    },
    description:{
        type: String,
        required: true,
    } ,
    category:{
        type: String,
        required: true,
    } , 
    author:{
        type: String,
        required: true,
    },
    isFree: { type: Boolean, default: false },
    creatorId:{
        type: mongoose.Types.ObjectId,
        ref: 'User',
    }
});
const Book = mongoose.model("Book", bookSchema);

export default Book;