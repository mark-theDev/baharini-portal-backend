const { createLogger, format, transports } = require("winston");

const { printf, timestamp, combine } = format;

const myFormat = printf(({ level, message, timestamp }) => {
  const formattedMessage =
    typeof message === "object" ? JSON.stringify(message, null, 2) : message;
  return `Timestamp: ${timestamp} \nlevel: ${level} \nMessage: ${formattedMessage}`;
});

const devLogger = () => {
  return createLogger({
    level: "debug",
    format: combine(
      timestamp({format: 'YYYY:mm:dd, HH:mm:ss'}),
      myFormat,
      // prettyPrint(),
    ),
    transports: [new transports.Console()],
  });
};

module.exports = devLogger;
