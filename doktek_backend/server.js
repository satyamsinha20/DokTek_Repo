const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const crypto = require("crypto");
const connectDB = require("./db");
const Inquiry = require("./models/Inquiry");
const OtpLog = require("./models/OtpLog");
const {
  sendOtpEmail,
  sendClientThankYouEmail,
  sendAdminNotificationEmail,
} = require("./emailService");

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Allowed Origins Whitelist
const allowedOrigins = [
  "https://www.doktek.in",
  "https://doktek.in",
  "http://localhost:3000",
];

// Add custom FRONTEND_URL from env if set
if (process.env.FRONTEND_URL && process.env.FRONTEND_URL !== "*") {
  const envUrl = process.env.FRONTEND_URL.replace(/\/$/, ""); // remove trailing slash
  if (!allowedOrigins.includes(envUrl)) {
    allowedOrigins.push(envUrl);
  }
}

// Strict CORS Middleware
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
    if (!origin) return callback(null, true);
    
    // Normalize incoming origin (remove trailing slash)
    const normalizedOrigin = origin.replace(/\/$/, "");
    if (allowedOrigins.includes(normalizedOrigin) || process.env.FRONTEND_URL === "*") {
      callback(null, true);
    } else {
      console.warn(`⚠️ Blocked by CORS: ${origin}`);
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); // Handle all preflight requests
app.use(express.json());

// In-Memory Backup Cache for fast lookups
const otpMemoryCache = new Map();

// Helper to get client IP
const getClientIp = (req) => {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket?.remoteAddress ||
    "127.0.0.1"
  );
};

// --- ROUTES ---

// 1. Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "DokTek Email & Database Backend",
    timestamp: new Date().toISOString(),
  });
});

// 2. Send OTP Endpoint
app.post("/api/send-otp", async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !email.includes("@")) {
      return res.status(400).json({ success: false, error: "Valid email address is required." });
    }

    const cleanEmail = email.trim().toLowerCase();
    const clientIp = getClientIp(req);

    // 🔒 24-Hour Rate Limit Check (Max 5 requests per 24 hours)
    const past24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const recentOtpCount = await OtpLog.countDocuments({
        email: cleanEmail,
        createdAt: { $gte: past24Hours },
      });

      if (recentOtpCount >= 5) {
        return res.status(429).json({
          success: false,
          error: "Your limit exceeded",
        });
      }
    } catch (dbErr) {
      console.warn("Rate limit DB check skipped:", dbErr.message);
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes validity

    // Store in MongoDB
    try {
      await OtpLog.create({
        email: cleanEmail,
        otp,
        verified: false,
        ip: clientIp,
        expiresAt,
      });
    } catch (dbErr) {
      console.warn("Failed to persist OTP to MongoDB:", dbErr.message);
    }

    // Backup in Memory Cache
    otpMemoryCache.set(cleanEmail, {
      otp,
      expiresAt: expiresAt.getTime(),
      verified: false,
      token: null,
    });

    // Dispatch Email via Nodemailer
    const result = await sendOtpEmail(cleanEmail, name, otp);

    res.json({
      success: true,
      message: `OTP sent to ${cleanEmail}`,
      simulated: !!result.simulated,
      demoOtp: result.simulated ? otp : undefined,
    });
  } catch (error) {
    console.error("❌ Error in /api/send-otp:", error.message || error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to send OTP email. Please check your Gmail App Password.",
    });
  }
});

// 3. Verify OTP Endpoint
app.post("/api/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, error: "Email and OTP are required." });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    // Check MongoDB first
    let record = null;
    try {
      record = await OtpLog.findOne({
        email: cleanEmail,
        expiresAt: { $gt: new Date() },
      }).sort({ createdAt: -1 });
    } catch (dbErr) {
      console.warn("DB OTP query fallback to memory cache:", dbErr.message);
    }

    // Memory cache fallback
    const memRecord = otpMemoryCache.get(cleanEmail);

    const validOtp = record ? record.otp : memRecord?.otp;
    const isExpired = record
      ? new Date() > record.expiresAt
      : !memRecord || Date.now() > memRecord.expiresAt;

    if (!validOtp) {
      return res.status(400).json({
        success: false,
        error: "No active OTP request found for this email. Please request a new code.",
      });
    }

    if (isExpired) {
      return res.status(400).json({
        success: false,
        error: "OTP has expired. Please request a new code.",
      });
    }

    if (validOtp !== cleanOtp) {
      return res.status(400).json({
        success: false,
        error: "Incorrect OTP code. Please verify and try again.",
      });
    }

    // Generate secure verification token
    const token = crypto.randomBytes(24).toString("hex");

    // Update in MongoDB
    if (record) {
      record.verified = true;
      record.token = token;
      await record.save();
    }

    // Update Memory Cache
    if (memRecord) {
      memRecord.verified = true;
      memRecord.token = token;
      otpMemoryCache.set(cleanEmail, memRecord);
    }

    res.json({
      success: true,
      verified: true,
      message: "Email verified successfully!",
      token,
    });
  } catch (error) {
    console.error("❌ Error in /api/verify-otp:", error);
    res.status(500).json({ success: false, error: "OTP verification failed." });
  }
});

// 4. Submit Contact Inquiry Endpoint
app.post("/api/submit-inquiry", async (req, res) => {
  try {
    const { name, email, service, message, token } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "All required fields must be filled." });
    }

    const cleanEmail = email.trim().toLowerCase();
    const clientIp = getClientIp(req);

    // 🔒 24-Hour Submission Limit Check (Max 5 submissions per 24 hours)
    const past24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const recentInquiries = await Inquiry.countDocuments({
        email: cleanEmail,
        createdAt: { $gte: past24Hours },
      });

      if (recentInquiries >= 5) {
        return res.status(429).json({
          success: false,
          error: "Your limit exceeded",
        });
      }
    } catch (dbErr) {
      console.warn("DB Inquiry limit check skipped:", dbErr.message);
    }

    // Check verification status in MongoDB or Memory
    let isVerified = false;
    try {
      const verifiedOtp = await OtpLog.findOne({
        email: cleanEmail,
        verified: true,
      }).sort({ createdAt: -1 });

      if (verifiedOtp) {
        isVerified = true;
      }
    } catch (dbErr) {
      console.warn("DB verification lookup skipped:", dbErr.message);
    }

    const memRecord = otpMemoryCache.get(cleanEmail);
    if (memRecord && memRecord.verified) {
      isVerified = true;
    }

    if (!isVerified) {
      return res.status(403).json({
        success: false,
        error: "Please verify your email address via OTP before submitting.",
      });
    }

    // 💾 Save Inquiry to MongoDB Compass Database
    try {
      await Inquiry.create({
        name,
        email: cleanEmail,
        service: service || "Web Development",
        message,
        ip: clientIp,
      });
      console.log(`✅ [MongoDB] New Inquiry saved from ${cleanEmail}`);
    } catch (dbErr) {
      console.error("❌ Failed to save inquiry to MongoDB:", dbErr.message);
    }

    // 1. Send Thank You confirmation email to Client
    await sendClientThankYouEmail({
      name,
      email: cleanEmail,
      service: service || "Web Development",
      message,
    });

    // 2. Send Alert Notification to Admin
    await sendAdminNotificationEmail({
      name,
      email: cleanEmail,
      service: service || "Web Development",
      message,
    });

    // Clear OTP record
    otpMemoryCache.delete(cleanEmail);

    res.json({
      success: true,
      message: "Your inquiry has been submitted and confirmation emails have been dispatched!",
    });
  } catch (error) {
    console.error("❌ Error in /api/submit-inquiry:", error);
    res.status(500).json({ success: false, error: "Failed to submit inquiry." });
  }
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n=================================================`);
  console.log(`🚀 DokTek Backend (MongoDB + Email) is RUNNING on port ${PORT}`);
  console.log(`👉 Local:   http://localhost:${PORT}`);
  console.log(`👉 API:     http://localhost:${PORT}/api/health`);
  console.log(`=================================================\n`);
});
