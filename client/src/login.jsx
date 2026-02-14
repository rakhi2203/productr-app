import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import "./login.css";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const inputs = useRef([]);

  const sendOtp = async () => {
    try {
      const res = await api.post("/auth/send-otp", { phone });
      if (res.data.message) {
        setStep(2);
        alert("OTP sent");
      }
    } catch (err) {
      alert("OTP not sent");
    }
  };

  const handleOtpChange = (e, index) => {
    const val = e.target.value.replace(/\D/, "");
    if (!val) return;

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    if (index < 5) inputs.current[index + 1].focus();
  };

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const verifyOtp = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      alert("Enter complete OTP");
      return;
    }

    try {
      const res = await api.post("/auth/verify-otp", {
        phone,
        otp: finalOtp,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token || "ok");
        navigate("/products");
      }
    } catch (err) {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-left">
          <img src="/runner.png" alt="img" />
          <p>Uplift your product to market</p>
        </div>

        <div className="login-right">
          <h2>Login to your Productr Account</h2>

          {step === 1 && (
            <>
              <label>Phone Number</label>
              <input
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <button onClick={sendOtp}>Login</button>
            </>
          )}

          {step === 2 && (
            <>
              <label>Enter OTP</label>
              <div className="otp-box">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    maxLength="1"
                    value={digit}
                    ref={(el) => (inputs.current[i] = el)}
                    onChange={(e) => handleOtpChange(e, i)}
                    onKeyDown={(e) => handleBackspace(e, i)}
                  />
                ))}
              </div>

              <button onClick={verifyOtp}>Verify OTP</button>

              <p className="resend">
                Didn't receive OTP? <span>Resend</span>
              </p>
            </>
          )}

          <div className="signup-box">
            <p>Don't have a Productr Account?</p>
            <span>SignUp Here</span>
          </div>
        </div>
      </div>
    </div>
  );
}
