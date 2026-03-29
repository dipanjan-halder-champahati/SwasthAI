import dotenv from "dotenv";
import app from "./httpApp.js";
import { connectMongo } from "./config/mongo.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectMongo();

  app.listen(PORT, () => {
    console.log(`SwasthAI Server running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
