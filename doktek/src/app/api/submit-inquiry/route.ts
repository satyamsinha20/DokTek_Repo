import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Inquiry } from "@/models/Inquiry";
import { OtpLog } from "@/models/OtpLog";
import { sendClientThankYouEmail, sendAdminNotificationEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "All required fields must be filled." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    await connectDB();

    // 1. 24-Hour Limit Check (Max 5 inquiries per 24 hours)
    const past24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    try {
      const recentCount = await Inquiry.countDocuments({
        email: cleanEmail,
        createdAt: { $gte: past24Hours },
      });

      if (recentCount >= 5) {
        return NextResponse.json(
          { success: false, error: "Your limit exceeded" },
          { status: 429 }
        );
      }
    } catch (dbErr: unknown) {
      console.warn("DB limit check skipped:", dbErr instanceof Error ? dbErr.message : dbErr);
    }

    // 2. Check OTP verification
    const verifiedOtp = await OtpLog.findOne({
      email: cleanEmail,
      verified: true,
    }).sort({ createdAt: -1 });

    if (!verifiedOtp) {
      return NextResponse.json(
        {
          success: false,
          error: "Please verify your email address via OTP before submitting.",
        },
        { status: 403 }
      );
    }

    // 3. Save Inquiry to MongoDB
    await Inquiry.create({
      name,
      email: cleanEmail,
      service: service || "Web Development",
      message,
    });
    console.log(`✅ [MongoDB] Saved inquiry from ${cleanEmail}`);

    // 4. Send Client confirmation email
    await sendClientThankYouEmail({
      name,
      email: cleanEmail,
      service: service || "Web Development",
      message,
    });

    // 5. Send Admin alert email
    await sendAdminNotificationEmail({
      name,
      email: cleanEmail,
      service: service || "Web Development",
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted and confirmation emails dispatched!",
    });
  } catch (error: unknown) {
    console.error("❌ Error in /api/submit-inquiry:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit inquiry." },
      { status: 500 }
    );
  }
}
