require("dotenv").config();

const express = require("express");
const connectDB = require("./backend/config/db");
const cors = require("cors");

const app = express();

connectDB();


app.use(cors());
app.use(express.json());

const employeeRoutes = require("./backend/routes/employeeRoutes");
app.use("/api/employees", employeeRoutes);

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});