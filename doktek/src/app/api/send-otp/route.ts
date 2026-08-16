import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { OtpLog } from "@/models/OtpLog";
import { sendOtpEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, name } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Valid email address is required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // 1. Connect DB
    await connectDB();

    // 2. 24-Hour Rate Limit Check (Max 5 requests per 24 hours)
    const past24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const recentOtpCount = await OtpLog.countDocuments({
        email: cleanEmail,
        createdAt: { $gte: past24Hours },
      });

      if (recentOtpCount >= 5) {
        return NextResponse.json(
          { success: false, error: "Your limit exceeded" },
          { status: 429 }
        );
      }
    } catch (dbErr: any) {
      console.warn("DB rate check skipped:", dbErr.message);
    }

    // 3. Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // 4. Save to DB
    try {
      await OtpLog.create({
        email: cleanEmail,
        otp,
        verified: false,
        expiresAt,
      });
    } catch (dbErr: any) {
      console.warn("Failed to persist OTP:", dbErr.message);
    }

    // 5. Send Email
    const emailResult = await sendOtpEmail(cleanEmail, name, otp);

    return NextResponse.json({
      success: true,
      message: `OTP sent to ${cleanEmail}`,
      simulated: !!emailResult.simulated,
      demoOtp: emailResult.simulated ? otp : undefined,
    });
  } catch (error: any) {
    console.error("❌ Error in /api/send-otp:", error.message || error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to send OTP. Please check email credentials.",
      },
      { status: 500 }
    );
  }
}
