import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  product: String,
  amount: Number,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("Order", orderSchema);
