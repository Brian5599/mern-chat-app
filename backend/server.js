import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
const port = process.env.PORT;

app.use("/api/message", messageRoutes);
app.listen(port, () => console.log(`Server listening on port ${port}`));
