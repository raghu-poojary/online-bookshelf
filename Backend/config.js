import dotenv from "dotenv";

dotenv.config();  // Load .env variables at the start

// Backend/config.js
const config = {
  JWT_SECRET: process.env.JWT_USER_PASSWORD || "default_secret_key",
  JWT_ADMIN_PASSWORD: process.env.JWT_ADMIN_PASSWORD || "default_secret_key",
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
};

export default config;
