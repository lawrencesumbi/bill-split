const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const { v4: uuidv4 } = require("uuid");
const transporter = require("./mailer"); // mailer.js

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "react_auth"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// ----------------- REGISTER -----------------
app.post("/register", async (req, res) => {
  const { lastname, firstname, nickname, email, username, password } = req.body;

  try {
    // 1️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2️⃣ Generate verification token
    const token = uuidv4();

    // 3️⃣ Insert user into database
    const sql = `
      INSERT INTO users 
      (lastname, firstname, nickname, email, username, password, verification_token, is_verified)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0)
    `;

    db.query(sql, [lastname, firstname, nickname, email, username, hashedPassword, token], async (err) => {
      if (err) return res.status(500).json({ error: err.message });

      // 4️⃣ Send welcome email
      const verifyLink = `http://localhost:5000/verify/${token}`;
      const loginLink = `http://localhost:5173/login`;

      transporter.sendMail({
        from: '"billsplit" <guiansumbi@gmail.com>',
        to: email,
        subject: "🎉 Welcome to Bill Split!",
        html: `
          <h2>Welcome ${firstname}! 🎉</h2>
          <p>Congratulations! Your account has been created successfully.</p>
          <p>Please click below to verify your email:</p>
          <a href="${verifyLink}" style="padding:10px 20px;background:#2563eb;color:white;text-decoration:none;border-radius:5px;">Verify My Email</a>
          <p>After verification, you can login here:</p>
          <a href="${loginLink}">Go to Login Page</a>
        `
      }, (err, info) => {
        if (err) console.log("Error sending email:", err);
        else console.log("Email sent:", info.response);
      });

      res.json({ message: "Registration successful! Check your email." });
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ----------------- VERIFY EMAIL -----------------
app.get("/verify/:token", (req, res) => {
  const { token } = req.params;

  const sql = `
    UPDATE users 
    SET is_verified = 1, verification_token = NULL
    WHERE verification_token = ?
  `;

  db.query(sql, [token], (err, result) => {
    if (err) return res.send("Verification failed.");
    if (result.affectedRows === 0) return res.send("Invalid or expired token.");

    res.send(`
      <h2>Email verified successfully! 🎉</h2>
      <a href="http://localhost:5173/login">Go to Login</a>
    `);
  });
});

// ----------------- LOGIN -----------------
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ?";

  db.query(sql, [username], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(400).json({ error: "User not found" });

    const user = results[0];

    // Check if verified
    if (!user.is_verified) {
      return res.status(403).json({
        error: "Please verify your email before logging in."
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    res.json({
      message: "Login successful",
      user: { id: user.id, username: user.username }
    });
  });
});

// ----------------- START SERVER -----------------
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});