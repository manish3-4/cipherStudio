import path from "path";
import express from "express";

import cookieParser from "cookie-parser";

import dotenv from "dotenv";
dotenv.config({path: "../.env"});

import authroutes from "./routes/auth.routes.js";
import fileRoutes from "./routes/files.routes.js";
import projectRoutes from "./routes/projects.routes.js";

import connectToMongoDB from "./db/connectToMongoDB.js";
const app = express();

const PORT = process.env.PORT || 3000;

const __dirname = path.resolve();

app.post("/", (req, res) => {
    //root route http://localhost:3000/
    res.send("hello world!");
});

app.use(express.json()); //to parse the  json data
app.use(cookieParser()); //to parse the  cookies


app.use("/api/users", authroutes);
app.use("/api/files", fileRoutes);
app.use("/api/projects", projectRoutes);



app.listen(PORT, ()=> 
{
//  console.log("MONGO_URI from env:", process.env.MONGO_URI);
    connectToMongoDB();
    console.log(`server is running on port ${PORT}`);

});