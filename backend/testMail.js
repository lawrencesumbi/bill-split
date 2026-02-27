const transporter = require("./mailer");

transporter.sendMail({
  from: '"billsplit" <guiansumbi@gmail.com>',
  to: "rowenasumbi5@gmail.com", // put your Gmail here
  subject: "Test Email",
  html: "<h1>Hello from Node!</h1>"
}, (err, info) => {
  if (err) {
    console.log("Error sending email:", err);
  } else {
    console.log("Email sent:", info.response);
  }
});