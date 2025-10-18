import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { email } = req.body;
  const fixedEmail = process.env.EMAIL_USER;

  if (!fixedEmail || !process.env.EMAIL_PASS) {
    return res.status(500).json({ message: "Email configuration missing" });
  }

  if (
    !email ||
    email.trim().toLowerCase() !== fixedEmail.trim().toLowerCase()
  ) {
    return res.status(400).json({ message: "Invalid email" });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      secure: true,
    });

    const mailOptions = {
      from: `"No-Reply" <${process.env.EMAIL_USER}>`,
      to: fixedEmail,
      subject: "Your OTP Code",
      text: `Your OTP code is: ${otp}`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("🔴 Nodemailer Error:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
}
