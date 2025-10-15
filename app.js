const express = require("express");
const app = express();
const path = require("path");
// NOTE: Make sure 'const path = require('path');' is at the very top of your server file.

app.get("/company-website", (req, res) => {
  // This tells Express to send the new HTML file when the link is clicked.
  // It looks inside the 'view' folder for the correct file.
  res.sendFile(path.join(__dirname, "view", "company-website.html"));
});
