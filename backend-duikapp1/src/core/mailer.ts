import nodemailer from 'nodemailer';

export async function sendEmail(title: string, gekregenBody: string) {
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
    subject: `${title}`,
    html: `${gekregenBody}`,
  });

  console.log("Message sent: %s", info.messageId);

  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}