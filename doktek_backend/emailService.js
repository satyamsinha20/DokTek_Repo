const nodemailer = require("nodemailer");

// Create Nodemailer Transporter
function getTransporter() {
  const user = process.env.EMAIL_USER ? process.env.EMAIL_USER.trim() : null;
  // Strip all spaces from Gmail 16-character App Passwords
  const pass = process.env.EMAIL_PASS ? process.env.EMAIL_PASS.replace(/\s+/g, "") : null;

  if (!user || !pass) {
    return null; // Dev mode / simulation
  }

  // Gmail optimized configuration
  if (user.endsWith("@gmail.com")) {
    return nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
      tls: {
        rejectUnauthorized: false,
      },
    });
  }

  // Custom SMTP configuration
  const host = process.env.EMAIL_HOST || "smtp.gmail.com";
  const port = parseInt(process.env.EMAIL_PORT || "465", 10);
  const secure = process.env.EMAIL_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: {
      rejectUnauthorized: false,
    },
  });
}

/**
 * 1. Send OTP Verification Email
 */
async function sendOtpEmail(toEmail, name, otp) {
  const transporter = getTransporter();
  const userName = name || "Valued Client";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7fb; margin: 0; padding: 0; }
    .container { max-width: 560px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0, 27, 94, 0.08); border: 1px solid #e2e8f0; }
    .header { background: #001B5E; padding: 28px; text-align: center; }
    .logo { height: 36px; }
    .body { padding: 36px 32px; color: #1e293b; }
    .greeting { font-size: 18px; font-weight: 700; color: #001B5E; margin-bottom: 12px; }
    .desc { font-size: 14px; color: #475569; line-height: 1.6; margin-bottom: 24px; }
    .otp-box { background: #F0F6FF; border: 2px dashed #007BFF; border-radius: 12px; padding: 20px; text-align: center; margin: 24px 0; }
    .otp-label { font-size: 12px; font-weight: 700; color: #007BFF; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 6px; }
    .otp-code { font-size: 32px; font-weight: 900; letter-spacing: 6px; color: #001B5E; font-family: monospace; }
    .note { font-size: 12px; color: #94a3b8; line-height: 1.5; margin-top: 20px; }
    .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png" alt="DokTek Logo" class="logo">
    </div>
    <div class="body">
      <div class="greeting">Hello ${userName},</div>
      <div class="desc">
        Thank you for reaching out to <strong>DokTek</strong>. Please use the verification code below to verify your email address and submit your project inquiry.
      </div>
      <div class="otp-box">
        <div class="otp-label">Your 6-Digit Verification Code</div>
        <div class="otp-code">${otp}</div>
      </div>
      <div class="note">
        ⏱️ This code is valid for <strong>5 minutes</strong>. If you did not request this verification code, please ignore this email.
      </div>
    </div>
    <div class="footer">
      &copy; 2026 DokTek — Software Development, Start to Finish.<br>
      India &bull; Global Delivery
    </div>
  </div>
</body>
</html>
  `;

  if (!transporter) {
    console.log(`\n========================================`);
    console.log(`[SIMULATED EMAIL - OTP]`);
    console.log(`To: ${toEmail}`);
    console.log(`OTP Code: ${otp}`);
    console.log(`(Configure EMAIL_PASS in .env to send real emails via SMTP)`);
    console.log(`========================================\n`);
    return { success: true, simulated: true, otp };
  }

  const info = await transporter.sendMail({
    from: `"DokTek Inquiries" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `Your DokTek Verification Code: ${otp}`,
    html,
  });

  return { success: true, messageId: info.messageId };
}

/**
 * 2. Send "Thank You for Contacting Us" Email to Client
 */
async function sendClientThankYouEmail(data) {
  const transporter = getTransporter();
  const { name, email, service, message } = data;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7fb; margin: 0; padding: 0; }
    .container { max-width: 560px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0, 27, 94, 0.08); border: 1px solid #e2e8f0; }
    .header { background: #001B5E; padding: 28px; text-align: center; }
    .logo { height: 36px; }
    .body { padding: 36px 32px; color: #1e293b; }
    .badge { display: inline-block; font-size: 11px; font-weight: 700; color: #FF9800; background: #FFF4E5; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 12px; }
    .greeting { font-size: 20px; font-weight: 800; color: #001B5E; margin-bottom: 12px; }
    .desc { font-size: 14px; color: #475569; line-height: 1.7; margin-bottom: 20px; }
    .summary-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin: 20px 0; }
    .summary-title { font-size: 13px; font-weight: 700; color: #001B5E; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em; }
    .summary-row { font-size: 13px; color: #334155; margin-bottom: 6px; }
    .message-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; font-size: 13px; color: #475569; font-style: italic; margin-top: 8px; }
    .next-steps { font-size: 14px; color: #334155; line-height: 1.6; margin-top: 20px; }
    .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://res.cloudinary.com/dyzqidpfx/image/upload/v1786795750/doktek-logo_w9lnoj.png" alt="DokTek Logo" class="logo">
    </div>
    <div class="body">
      <span class="badge">Inquiry Received</span>
      <div class="greeting">Thank You, ${name}!</div>
      <div class="desc">
        We have successfully received your project inquiry. Our technical team is reviewing your requirements and will reach out to you within <strong>24 hours</strong>.
      </div>

      <div class="summary-card">
        <div class="summary-title">Inquiry Summary</div>
        <div class="summary-row"><strong>Service:</strong> ${service}</div>
        <div class="summary-row"><strong>Contact Email:</strong> ${email}</div>
        <div class="summary-row"><strong>Project Overview:</strong></div>
        <div class="message-box">${message}</div>
      </div>

      <div class="next-steps">
        💡 <strong>What Happens Next?</strong><br>
        1. Our engineering lead reviews your requirements.<br>
        2. We schedule a brief consultation call to align on scope &amp; architecture.<br>
        3. You receive a detailed technical proposal and timeline.
      </div>
    </div>
    <div class="footer">
      DokTek — Software Development, Start to Finish.<br>
      Direct Email: <a href="mailto:skumarsinha1979@gmail.com" style="color: #007BFF; text-decoration: none;">skumarsinha1979@gmail.com</a>
    </div>
  </div>
</body>
</html>
  `;

  if (!transporter) {
    console.log(`\n========================================`);
    console.log(`[SIMULATED EMAIL - CLIENT THANK YOU]`);
    console.log(`To: ${email}`);
    console.log(`Subject: Thank you for contacting DokTek!`);
    console.log(`========================================\n`);
    return { success: true, simulated: true };
  }

  const info = await transporter.sendMail({
    from: `"DokTek Team" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thank you for contacting DokTek, ${name}!`,
    html,
  });

  return { success: true, messageId: info.messageId };
}

/**
 * 3. Send Notification to DokTek Admin
 */
async function sendAdminNotificationEmail(data) {
  const transporter = getTransporter();
  const { name, email, service, message } = data;
  const adminEmail = process.env.ADMIN_EMAIL || "skumarsinha1979@gmail.com";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; background-color: #f4f7fb; padding: 20px; }
    .card { background: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0; max-width: 600px; margin: 0 auto; }
    h2 { color: #001B5E; margin-top: 0; }
    .item { margin-bottom: 12px; font-size: 14px; }
    .label { font-weight: bold; color: #475569; }
    .msg { background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #cbd5e1; margin-top: 6px; font-size: 14px; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="card">
    <h2>🚀 New Project Inquiry Received — DokTek</h2>
    <div class="item"><span class="label">Client Name:</span> ${name}</div>
    <div class="item"><span class="label">Client Email:</span> <a href="mailto:${email}">${email}</a></div>
    <div class="item"><span class="label">Service Required:</span> <strong>${service}</strong></div>
    <div class="item"><span class="label">Received At:</span> ${new Date().toLocaleString()}</div>
    <div class="item">
      <span class="label">Project Overview:</span>
      <div class="msg">${message}</div>
    </div>
  </div>
</body>
</html>
  `;

  if (!transporter) {
    console.log(`\n========================================`);
    console.log(`[SIMULATED EMAIL - ADMIN NOTIFICATION]`);
    console.log(`To Admin: ${adminEmail}`);
    console.log(`Client: ${name} (${email}) - ${service}`);
    console.log(`========================================\n`);
    return { success: true, simulated: true };
  }

  const info = await transporter.sendMail({
    from: `"DokTek System" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: `🔥 New Lead: ${name} - ${service}`,
    html,
  });

  return { success: true, messageId: info.messageId };
}

module.exports = {
  sendOtpEmail,
  sendClientThankYouEmail,
  sendAdminNotificationEmail,
};
