const express = require("express");
const healthRoutes = require("./routes/healthRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", healthRoutes);

module.exports = app;
