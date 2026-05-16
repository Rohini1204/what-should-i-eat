const express = require("express");
const path = require("path");

const router = express.Router();
const templatesDir = path.join(__dirname, "..", "..", "templates");

const pages = {
  "/": "index.html",
  "/login": "login.html",
  "/signup": "signup.html",
  "/profile": "profile.html",
  "/favorites": "favorites.html",
  "/meal": "meal.html",
  "/ai-chef": "ai-chef.html"
};

Object.entries(pages).forEach(([route, file]) => {
  router.get(route, (req, res) => {
    res.sendFile(path.join(templatesDir, file));
  });
});

module.exports = router;
