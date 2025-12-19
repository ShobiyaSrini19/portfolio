const express = require("express");
require("./mongo");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const Contact = require("./models/Contact");
const mongoose = require("mongoose");
const app = express();
const generateToken = require("./utils/generateToken");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "hbs");
app.set("views", "templates");

app.use((req, res, next) => {
  console.log("➡️ Request:", req.method, req.url);
  next();
});


app.get("/", (req, res) => {
  res.render("home");
});

app.post("/contact", async (req, res) => {
  console.log("📩 Incoming data:", req.body);

  const contact = await Contact.create(req.body);

  const token = jwt.sign(
    { id: contact._id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  contact.token = token;
  await contact.save();

  res.json({ success: true, token });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
