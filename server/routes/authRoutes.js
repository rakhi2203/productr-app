
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

let otpStore = {};

router.post("/send-otp", (req, res) => {
  const { phone } = req.body;

  if (!phone) return res.status(400).json({ message: "Phone required" });

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[phone] = otp;

  console.log(`📲 OTP for ${phone}: ${otp}`);

  res.json({ message: "OTP sent successfully" });
});

router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] == otp) {
    delete otpStore[phone];

    const token = jwt.sign({ phone }, "secret123", { expiresIn: "1d" });

    return res.json({ success: true, token });
  }

  res.status(400).json({ success: false, message: "Invalid OTP" });
});

module.exports = router;

