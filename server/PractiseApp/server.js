const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const ConnectDB = require("./config/db");
const todoRoute = require("./routes/todoRoute");
const errorHandler = require("./middleware/errorHandler");
ConnectDB();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoute);

app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port"));
