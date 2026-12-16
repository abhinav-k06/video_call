// import express from "express";
// import { createServer } from "node:http";
// import {Server} from "socket.io";
// import mongoose from "mongoose";
// import { connectToSocket } from "./controllers/socketManager.js";
// import cors from "cors";

// const app = express();
// const server = createServer(app);
// const io = connectToSocket(server);



// app.set("port",(process.env.PORT || 8000))

// app.get("/home",(req,res)=>{
//     return res.json({"hello":"World"})
// });

// app.use(cors());
// app.use(express.json({limit:"40kb"}));
// app.use(express.urlencoded({limit:"40kb" , extended:true}));

// const start = async ()=>{
//     app.set("mongo_user")
//     const connectionDb = await mongoose.connect("mongodb+srv://abhinav06850_db_user:PpmIDnrHAtW3btXE@connectx.ultdhey.mongodb.net/?appName=ConnectX")
//     console.log('MONGO Connected DB Host: ${connectionDb.connection.connection.host}')
//     server.listen(8000,()=>{
//         console.log("LISTENIN ON PORT 8000")
//     });
// }

// start();


// import express from "express";
// import { createServer } from "node:http";

// import { Server } from "socket.io";

// import mongoose from "mongoose";
// import { connectToSocket } from "./controllers/socketManager.js";

// import cors from "cors";
// import userRoutes from "./routes/users.routes.js";

// const app = express();
// const server = createServer(app);
// const io = connectToSocket(server);


// app.set("port", (process.env.PORT || 8000))
// app.use(cors());
// app.use(express.json({ limit: "40kb" }));
// app.use(express.urlencoded({ limit: "40kb", extended: true }));

// app.use("/api/v1/users", userRoutes);

// const start = async () => {
//     app.set("mongo_user")
//     const connectionDb = await mongoose.connect("mongodb+srv://imdigitalashish:imdigitalashish@cluster0.cujabk4.mongodb.net/")

//     console.log(`MONGO Connected DB HOst: ${connectionDb.connection.host}`)
//     server.listen(app.get("port"), () => {
//         console.log("LISTENIN ON PORT 8000")
//     });



// }



// start();


import express from "express";
import { createServer } from "node:http";

import { Server } from "socket.io";

import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port", (process.env.PORT || 8000))
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));



app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


app.use("/api/v1/users", userRoutes);

const start = async () => {
    app.set("mongo_user")
    // const connectionDb = await mongoose.connect("mongodb+srv://imdigitalashish:imdigitalashish@cluster0.cujabk4.mongodb.net/")
    const connectionDb = await mongoose.connect(
  "mongodb+srv://abhinav06850_db_user:abhinav100@connectx.ultdhey.mongodb.net/?appName=ConnectX"
);



    console.log(`MONGO Connected DB HOst: ${connectionDb.connection.host}`)
    server.listen(app.get("port"), () => {
        console.log("LISTENIN ON PORT 8000")
    });



}



start();