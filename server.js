const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

/* Routes */

const authRoutes = require("./routes/authRoutes");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

/* Middleware */

app.use(

  cors({

    origin: "http://localhost:5173",

    credentials: true,

  })

);

app.use(express.json());

/* Routes Middleware */

app.use("/api/auth", authRoutes);

app.use("/api/bookings", bookingRoutes);

/* MongoDB Connection */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log("MongoDB Connected ✅");

  })
  .catch((error) => {

    console.log(error);

  });

/* Test Route */

app.get("/", (req, res) => {

  res.send("Matrix Saloon Backend Running 🚀");

});

/* Port */

const PORT = process.env.PORT || 5000;

/* Server */

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});