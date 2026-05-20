const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

/* TEST REGISTER ROUTE */

router.get("/register", (req, res) => {

  res.send("Register Route Working ✅");

});

/* TEST LOGIN ROUTE */

router.get("/login", (req, res) => {

  res.send("Login Route Working ✅");

});

/* GET ALL USERS */

router.get("/users", async (req, res) => {

  try {

    const users = await User.find();

    res.status(200).json(users);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

/* DELETE USER */

router.delete("/users/:id", async (req, res) => {

  try {

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({

      message: "User Deleted Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

/* REGISTER */

router.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    /* Check Existing User */

    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({

        message: "User already exists",

      });

    }

    /* Hash Password */

    const hashedPassword = await bcrypt.hash(password, 10);

    /* Create User */

    const newUser = new User({

      name,

      email,

      password: hashedPassword,

    });

    await newUser.save();

    res.status(201).json({

      message: "User Registered Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

/* LOGIN */

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    /* Find User */

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({

        message: "Invalid Email",

      });

    }

    /* Compare Password */

    const isMatch = await bcrypt.compare(

      password,

      user.password

    );

    if (!isMatch) {

      return res.status(400).json({

        message: "Invalid Password",

      });

    }

    /* JWT Token */

    const token = jwt.sign(

      {

        id: user._id,

      },

      "secretkey",

      {

        expiresIn: "7d",

      }

    );

    res.status(200).json({

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

      },

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message: "Server Error",

    });

  }

});

module.exports = router;