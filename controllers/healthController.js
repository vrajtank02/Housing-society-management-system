const getHome = (req, res) => {
  res.send("Housing Society Management System is running!");
};

const getHealth = (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
};

module.exports = { getHome, getHealth };
