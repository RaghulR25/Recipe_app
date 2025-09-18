import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import recipeRoutes from "./routes/recipeRoutes.js";

dotenv.config();


connectDB();

const app = express();


app.use(express.json());


app.use("/api/recipes", recipeRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Recipe API running..." }); // ✅ this ensures response
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error", error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));