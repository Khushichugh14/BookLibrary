import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,       // e.g. "smtp.gmail.com"
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,                     // true for 465, false for others
  auth: {
    user: process.env.SMTP_USER,     // your email
    pass: process.env.SMTP_PASS,     // your email password / app password
  },
});

export const sendWelcomeEmail = async (toEmail) => {
  await transporter.sendMail({
    from: `"Book Library Manager" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: "Welcome to Book Library Manager!",
    text: "Welcome to Book Library Manager!",
  });
};

export const sendBookAddedEmail = async (toEmail, bookTitle) => {
  await transporter.sendMail({
    from: `"Book Library Manager" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: "New Book Added",
    text: `You added ${bookTitle} to your library.`,
  });
};


export const sendWelcomeEmail = async (toEmail) => {
  console.log("📨 Trying to send welcome email to:", toEmail);

  await transporter.sendMail({
    from: `"Book Library Manager" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: "Welcome to Book Library Manager!",
    text: "Welcome to Book Library Manager!",
  });

  console.log("✅ Welcome email sent!");
};