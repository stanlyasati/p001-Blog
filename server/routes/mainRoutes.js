const express = require("express");
const router = express.Router();

// routes
/**
 * GET
 * home page
 */
router.get("/", (req, res) => {
  const data = {
    title: "Home Page",
    description: "This Home pg was made with Love!",
  };

  res.render("pages/index", { data });
});

/**
 * GET
 * about page
 */
router.get("/about", (req, res) => {
  const data = {
    title: "About Page",
    description: "This About pg was made with Love!",
  };

  res.render("pages/about", { data });
});

/**
 * GET
 * contact page
 */
router.get("/contact", (req, res) => {
  const data = {
    title: "Contact Page",
    description: "This Contact pg was made with Love!",
  };

  res.render("pages/contact", { data });
});

/**
 * GET
 * privacy page
 */
router.get("/privacy", (req, res) => {
  const data = {
    title: "Privacy Page",
    description: "This Privacy pg was made with Love!",
  };

  res.render("pages/privacy", { data });
});

/**
 * GET
 * terms page
 */
router.get("/terms", (req, res) => {
  const data = {
    title: "Terms Page",
    description: "This Terms pg was made with Love!",
  };

  res.render("pages/terms", { data });
});

module.exports = router;
