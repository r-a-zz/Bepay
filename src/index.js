import express from "express";
import mongoose from "mongoose";
import ordersRouter from "./orders.js";

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/bepay", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use("/orders", ordersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
