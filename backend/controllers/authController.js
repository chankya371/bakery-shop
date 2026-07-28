import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Send OTP
export const sendOTP = async (req, res) => {
  try {
    const { mobile } = req.body;

    // Validation
    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: "Mobile number is required",
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // OTP Expiry (5 minutes)
    const otpExpire = new Date(Date.now() + 5 * 60 * 1000);

    // Check User
    let user = await User.findOne({ mobile });

    if (!user) {
      // New User
      user = await User.create({
        mobile,
        otp,
        otpExpire,
      });
    } else {
      // Existing User
      user.otp = otp;
      user.otpExpire = otpExpire;

      await user.save();
    }

    // Console
    console.log(`OTP for ${mobile}: ${otp}`);

    res.status(200).json({
      success: true,
      message: "OTP Sent Successfully",
      otp, // Development only (Remove in production)
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// Verify OTP

export const verifyOTP = async (req, res) => {
  try {

    const { mobile, otp } = req.body;

    // Check User
    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    // Check OTP
    if (user.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Check Expiry
    if (user.otpExpire < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP Expired",
      });
    }

    // Clear OTP
    user.otp = null;
    user.otpExpire = null;

    await user.save();

    // Generate Token
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};