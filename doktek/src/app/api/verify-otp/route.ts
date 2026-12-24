import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import { OtpLog } from "@/models/OtpLog";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, otp } = body;

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, error: "Email and OTP are required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = otp.trim();

    await connectDB();

    const record = await OtpLog.findOne({
      email: cleanEmail,
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    if (!record) {
      return NextResponse.json(
        {
          success: false,
          error: "No active OTP request found for this email. Please request a new code.",
        },
        { status: 400 }
      );
    }

    if (new Date() > record.expiresAt) {
      return NextResponse.json(
        {
          success: false,
          error: "OTP has expired. Please request a new code.",
        },
        { status: 400 }
      );
    }

    if (record.otp !== cleanOtp) {
      return NextResponse.json(
        {
          success: false,
          error: "Incorrect OTP code. Please verify and try again.",
        },
        { status: 400 }
      );
    }

    // Generate secure token
    const token = crypto.randomBytes(24).toString("hex");
    record.verified = true;
    record.token = token;
    await record.save();

    return NextResponse.json({
      success: true,
      verified: true,
      message: "Email verified successfully!",
      token,
    });
  } catch (error: unknown) {
    console.error("❌ Error in /api/verify-otp:", error);
    return NextResponse.json(
      { success: false, error: "OTP verification failed." },
      { status: 500 }
    );
  }
}
