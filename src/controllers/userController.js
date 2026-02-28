const logger = require("../logger");
const userService = require("../services/userService");

const createUser = async (req, res) => {
  try {
    const newUser = await userService.createUser(req.body);

     logger.info('Created user', newUser);

    res.status(201).json({
      success: true,
      message: "Successful created user!",
      data: newUser,
    });
  } catch (error) {
    logger.error(`User controller caught error:${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = { createUser };
