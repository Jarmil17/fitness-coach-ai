const cors = require("cors");
const express = require("express");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");
const planRoutes = require("./routes/planRoutes");
const progressRoutes = require("./routes/progressRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();
const legacyDashboardPath = path.join(__dirname, "..", "public");
const uploadsPath = path.join(__dirname, "..", "uploads");

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: false,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.json({ success: true, message: "Fitness AI API Server. Use the frontend at http://localhost:5173" });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Fitness AI API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/progress", progressRoutes);
app.use("/uploads", express.static(uploadsPath));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
