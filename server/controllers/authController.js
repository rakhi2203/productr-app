exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    global.otpStore = global.otpStore || {};
    global.otpStore[phone] = otp;

    console.log(`\n📲 OTP for ${phone}: ${otp}\n`);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.log("OTP Error:", err);
    res.status(500).json({ message: "OTP not sent" });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    if (global.otpStore[phone] == otp) {
      delete global.otpStore[phone];
      res.json({ token: "login-success" });
    } else {
      res.status(400).json({ message: "Invalid OTP" });
    }
  } catch (err) {
    res.status(500).json({ message: "OTP verify failed" });
  }
};
