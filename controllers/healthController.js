const mongoose = require("mongoose");
const getHome = (req, res) => {
  res.send("Housing Society Management System is running!");
};

const getHealth = (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
};

module.exports = { getHome, getHealth };
