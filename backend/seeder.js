import dotenv from "dotenv";
import colors from "colors";
import bcrypt from "bcryptjs";

import connectDB from "./config/db.js";
import Product from "./models/productModel.js";
import User from "./models/userModel.js";
import Order from "./models/orderModel.js";

import products from "./data/products.js";
import users from "./data/users.js";
import dns from "node:dns";

dotenv.config();
dns.setServers(["1.1.1.1"]);

const importData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const sampleUsers = users.map((user) => ({
      ...user,
      password: bcrypt.hashSync(user.password, 10),
    }));

    await User.insertMany(sampleUsers);
    await Product.insertMany(products);

    console.log("Data Imported!".green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data Destroyed!".red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
