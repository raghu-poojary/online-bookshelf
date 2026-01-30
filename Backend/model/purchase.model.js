import mongoose from "mongoose";

const purchaseSchema = mongoose.Schema({
    user:{
        type: mongoose.Types.ObjectId,
        ref: 'User',
    },
    book:{
        type: mongoose.Types.ObjectId,
        ref: 'Book',
    }
},{ timestamps: true });
export  const Purchase = mongoose.model("purchase", purchaseSchema);
