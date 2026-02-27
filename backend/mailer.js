const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "guiansumbi@gmail.com",
    pass: "hoxy ducy ufjv jmnk"
  }
});

module.exports = transporter;