import dns from "dns";
dns.setServers(['8.8.8.8'])
import dotenv from "dotenv"
dotenv.config()

import healthRoutes from "./src/routes/health.routes.js"
import express from "express";
import { errorHandler,notFound } from "./src/middleware/error.middleware.js";
import connectDB from "./src/config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/auth.routes.js"
import productRoutes from "./src/routes/product.routes.js";
import cartRoutes from "./src/routes/cart.routes.js";
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cookieParser())
app.use(healthRoutes)

//register and login endpoints: /api/auth/register and /api/auth/login
app.use("/api/auth",authRoutes);
// Mount product endpoints before the fallback 404 handler.
app.use("/api/products", productRoutes);
// Cart ke routes 404 handler se pehle register karo.
app.use("/api/cart", cartRoutes);
app.use(notFound);
app.use(errorHandler);
await connectDB();
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})
