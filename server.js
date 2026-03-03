import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import { connectDB } from "./config/db.js";
import projectRoutes from "./routes/projectRoutes.js";

dotenv.config();
// connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;
const HOST = process.env.HOST;


app.use("/api/projects", projectRoutes);
app.get("/v1",((req, res)=>{
    res.json( {
        statusCode :200,
        message : "Success",
        data : null
    })
}))

app.listen(PORT, HOST, () => console.log("Server running on port 5000"));