const jwt = require("jsonwebtoken");

const generateToken = (contactId) => {
  return jwt.sign(
    { id: contactId },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

module.exports = generateToken;
