import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    email: String,
    userId: String,
    bookId: String,
    paymentId: String,
    amount: Number,
    status: String,
    quantity: { type: Number, default: 1 },
});
const Order = mongoose.model("Order", orderSchema);
export default Order;