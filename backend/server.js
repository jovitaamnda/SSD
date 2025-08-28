const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors({
  origin: "*", // Mengizinkan akses dari semua origin
  methods: ["GET", "POST", "PUT", "DELETE"], // Mengizinkan semua metode
}));
app.use(express.json());

const MONGO_URI = "mongodb+srv://jovitaamnda:Ayam2806@cluster0.zqgz9iz.mongodb.net/mydatabase?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

const userRoutes = require("./routes/userRoutes");
const projectRoutes = require("./routes/projectRoutes");
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));