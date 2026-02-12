import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js"
import connectDB from "./config/db.js";


connectDB();
const app = express();
app.use(cors());
app.use(express.json());


//ye prefix hai 
app.use("/api/auth",authRoutes);

app.get("/",(req,res) => {
    res.send("Server is working is not chetna");
})


// ..port or server slot
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

