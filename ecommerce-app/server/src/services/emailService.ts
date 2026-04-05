import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

export const emailService = {
  async send(to: string, subject: string, html: string) {
    await transporter.sendMail({
      from: `"${process.env.VITE_APP_NAME || 'Store'}" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
  },

  orderConfirmed: (to: string, orderId: number) =>
    emailService.send(to, `Order #${orderId} Confirmed`, `<p>Your order #${orderId} has been confirmed.</p>`),

  passwordReset: (to: string, resetUrl: string) =>
    emailService.send(to, 'Reset Your Password', `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`),
};
