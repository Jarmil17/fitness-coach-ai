const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
const USE_MOCK = process.env.USE_MOCK_DB === "true";

console.log("DEBUG: USE_MOCK_DB =", process.env.USE_MOCK_DB);

if (USE_MOCK) {
  console.warn("--- [BOOT] MOCK MODE DETECTED ---");
  console.log("Mocking database layer to prevent timeouts...");
  mongoose.set("bufferCommands", false);
  
  // Highjack the internal model behavior to ensure queries never hang
  const originalModel = mongoose.model;
  mongoose.model = function(name, schema) {
    if (schema) schema.set('bufferCommands', false);
    return originalModel.apply(this, arguments);
  };
}

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`API server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();

