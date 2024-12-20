import nodemailer from 'nodemailer';
import { getLogger } from './logging';

export async function sendEmail() {
  const testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user, 
      pass: testAccount.pass, 
    },
  });

  const info = await transporter.sendMail({
    from: '"duikschool ADDalton" <sender@example.com>', 
    to: "bar@example.com, baz@example.com", 
    subject: "niewe activitiet",
    html: "<b>Hello world?</b>",
  });

  console.log("Message sent: %s", info.messageId);

  getLogger().info("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}