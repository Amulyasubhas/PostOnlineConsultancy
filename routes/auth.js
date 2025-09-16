// routes/auth.js
const express = require("express");
const { check } = require("express-validator");
const { validate } = require("../middleware/validate");
const authController = require("../controllers/authController");

const router = express.Router();

// POST /api/auth/login
router.post(
  "/login",
  [
    check("email", "Valid email is required").isEmail(),
    check("password", "Password is required").not().isEmpty(),
    validate, // custom middleware to handle validation errors
  ],
  authController.login
);

module.exports = router;
