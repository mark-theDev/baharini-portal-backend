const logger = require("../logger");
const userService = require("../services/userService");

const createUser = async (req, res) => {
  try {
    const newUser = await userService.createUser(req.body);

    logger.info("Created user", newUser);

    res.status(201).json({
      success: true,
      message: "Successful created user!",
      data: newUser,
    });
  } catch (error) {
    logger.error(`Create user controller error:${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await userService.fetchAllUsers();

    logger.info("Fetched users", users);

    res.status(201).json({
      success: true,
      message: "Successfully fetched users",
      count: users.length,
      data: users,
    });
  } catch (error) {
    logger.error(`Get users controller error:${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedUser = await userService.updateUser(id, req.body);

    if (updatedUser) {
      return res.status(200).json({
        success: true,
        message: "Successfully updated user",
        data: updatedUser,
      }); 
    }

    res.status(404).json({
      success: false,
      message: "User not found, try again",
    });
  } catch (error) {
    logger.error(`Update user controller error: ${error.message}`);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createUser, getAllUsers, updateUser };
