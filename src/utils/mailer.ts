import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.example.com",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function emailVerification(email: string, token: string) {
  const link = `http://localhost:5173/verify-email?token=${token}`;
  try {
    const info = await transporter.sendMail({
      from: '"HiverLoop" <noreply@HiverLoop.com>', // sender address
      to: email,
      subject: "Please Verify Your Email", // subject line
      html: `<p>Click <a href="${link}">Here</a> to Verify Your Email Account</p>`, // HTML body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
}
