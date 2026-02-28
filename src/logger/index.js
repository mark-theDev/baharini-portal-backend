const devLogger = require("./devLogger");
const prodLogger = require("./prodLogger");

const logger =
  process.env.NODE_ENV === "production" ? prodLogger() : devLogger();

module.exports = logger;
