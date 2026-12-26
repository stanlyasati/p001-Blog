const express = require("express");
const expressLayout = require("express-ejs-layouts");

// App creation
const app = express();

// Environment
require("dotenv").config();
const PORT = process.env.PORT || 5000;

// Live Reload (Development only)
if (process.env.NODE_ENV !== "production") {
  app.use(require("./server/liveReload")());
}

// Public folder
app.use(express.static("public"));

// Templating Engine
app.use(expressLayout);
app.set("layout", "./layouts/mainLayout.ejs");
app.set("view engine", "ejs");

// Routes
app.use("/", require("./server/routes/mainRoutes.js"));

// Server
app.listen(PORT, () => {
  console.log(`App listening at http://localhost:${PORT}`);
});
