import dotenv from "dotenv";

// Load values from .env before reading them.
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

// Stop startup if token signing has no secret.
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not set in environment variables");
}

export const config = {
  JWT_SECRET,
  NODE_ENV: process.env.NODE_ENV || "development",
};