const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 8080;

app.disable("x-powered-by");
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    service: "saffron-courtyard-website",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/order", (req, res) => {
  res.json({
    restaurant: "Saffron Courtyard",
    status: "Demo Ready",
    stages: ["Order received", "Ingredients prepared", "Cooking", "Quality check", "Plating", "Served"]
  });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Saffron Courtyard website running on port ${port}`);
  });
}

module.exports = app;