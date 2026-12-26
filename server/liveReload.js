const livereload = require("livereload");
const connectLiveReload = require("connect-livereload");

const liveReloadServer = livereload.createServer({
  extraExts: ["ejs"],
});

liveReloadServer.watch(["public", "views"]);

module.exports = connectLiveReload;
