import nodemailer from 'nodemailer';

function sendEmail(email, password) {

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'vilekhofficial@gmail.com',
      pass: 'bgaxsmrkifntyuqp'
    }
  });

  const mailOptions = {
    from: 'vilekhofficial@gmail.com',
    to: email,
    subject: 'eAuction verification mail',
    html: "<h1>Welcome to Tenders</h1><p>You have successfully register on our application, your credentials are attached below</p><h2>Username : " + email + "</h2><h2>Password : " + password + "</h2><p>Click on the link below to verify your account</p>http://localhost:3000/verify?emailid=" + email
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}

export default sendEmail;