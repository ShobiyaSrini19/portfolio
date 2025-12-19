const mongoose = require("mongoose");
require("./mongo");

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

module.exports = mongoose;
