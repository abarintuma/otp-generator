import { useState, useRef, useEffect } from "react";

const OTPGenerator = () => {
  const [otp, setOtp] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef(null);

  const generateOTP = () => {
    const buffer = new Uint32Array(1);
    window.crypto.getRandomValues(buffer);

    const newOtp = (buffer[0] % 1000000).toString().padStart(6, "0");

    setOtp(newOtp);
  };

  const startTimer = () => {
    clearInterval(intervalRef.current);

    setTimeLeft(5);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleGenerate = () => {
    generateOTP();
    startTimer();
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>

      <h2 id="otp-display">
        {otp ? otp : "Click 'Generate OTP' to get a code"}
      </h2>

      <p id="otp-timer" aria-live="polite">
        {timeLeft > 0
          ? `Expires in: ${timeLeft} seconds`
          : otp
            ? "OTP expired. Click the button to generate a new OTP."
            : ""}
      </p>

      <button
        id="generate-otp-button"
        onClick={handleGenerate}
        disabled={timeLeft > 0}
        className="cursor-pointer disabled:cursor-not-allowed"
      >
        Generate OTP
      </button>
    </div>
  );
};

export default OTPGenerator;
