import express from "express";
import dotenv from "dotenv";
import dns from "node:dns";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors";

dotenv.config({ override: true });

// Use Cloudflare DNS to resolve MongoDB Atlas SRV records
dns.setServers(["1.1.1.1"]);

connectDB();

const port = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
