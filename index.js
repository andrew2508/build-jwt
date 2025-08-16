const express = require("express");
const cors = require("cors");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const route = require('./routes')
const db = require('./config/db')


dotenv.config();


db.connect()
app.use(cors());
app.use(cookieParser());
app.use(express.json());



//Route init
route(app)

app.listen(8000, () => {
  console.log("Server is running");
});