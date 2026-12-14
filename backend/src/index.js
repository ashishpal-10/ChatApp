import express from "express"
import dotenv from "dotenv"
import cookieparser from "cookie-parser"
import cors from "cors"
import {connectDB} from "./lib/db.js"

import authRoutes from "./routes/auth.routes.js"
import messageRoutes from "../src/routes/message.route.js"

import {app,io,server} from "../src/lib/socket.js"
dotenv.config()

const PORT = process.env.PORT || 5000

// const app = express()

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:4173",
    "https://chatapp-xc4o.onrender.com",
    ...(process.env.CORS_ORIGIN
        ? process.env.CORS_ORIGIN.split(",").map(origin => origin.trim())
        : []),
];

app.use(cookieparser())

app.use(cors({
    origin: allowedOrigins,
    credentials:true,
}))

app.use(express.json({limit:"50mb"}));

app.use("/api", (_req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});

// Routes

app.use("/api/auth",authRoutes)
app.use("/api/message",messageRoutes)


server.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`)
    connectDB();
})

