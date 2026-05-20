const express = require("express");

const Booking = require("../models/Booking");

const router = express.Router();

/* CREATE BOOKING */

router.post("/", async (req, res) => {

  try {

    const booking = new Booking(req.body);

    await booking.save();

    res.status(201).json({

      message: "Booking Saved Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

/* GET ALL BOOKINGS */

router.get("/", async (req, res) => {

  try {

    const bookings = await Booking.find();

    res.status(200).json(bookings);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

module.exports = router;