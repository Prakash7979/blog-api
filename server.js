import app from "./app.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import colors from "colors";

// Load env vars - must be before any code that uses process.env
dotenv.config({ path: "./.env" });

// Connect to database
connectDB();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

const server = app.listen(
  PORT,
  console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`.yellow.bold)
);

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.log(`Error: ${err.message}`.red);
  // Close server & exit process
  server.close(() => process.exit(1));
});
export default server;
