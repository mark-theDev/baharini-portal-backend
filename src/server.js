require("dotenv").config();

const app = require("../app");

const db = require("./config/db");

const logger = require("./logger/index");

const PORT = process.env.PORT;

app.listen(PORT, () => {
  logger.info(
    `🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`,
  );
});
