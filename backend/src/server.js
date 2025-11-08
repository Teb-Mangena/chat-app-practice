import express from "express";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";

// create app
const app = express();
const { PORT } = ENV;

// middlewares
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(morgan('dev'));

// Routes
app.get('/',(req,res) => {
  res.send("Running the chat app backend");
});

connectDB().then(() => {
  // listening to port
  app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
  });
});