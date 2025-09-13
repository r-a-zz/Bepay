import mongoose from "mongoose";
import User from "./models/User.js";
import Order from "./models/Order.js";

async function seed() {
  await mongoose.connect("mongodb://localhost:27017/bepay", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  await User.deleteMany({});
  await Order.deleteMany({});

  const users = await User.insertMany([
    { name: "Raj", email: "rajabhishek.id@domain.com" },
    { name: "naveen", email: "naveen@domain.com" },
  ]);

  await Order.insertMany([
    { product: "Book", amount: 2, userId: users[0]._id },
    { product: "Pen", amount: 5, userId: users[1]._id },
    { product: "Notebook", amount: 1, userId: users[0]._id },
  ]);

  console.log("Database seeded!");
  mongoose.disconnect();
}

seed();
