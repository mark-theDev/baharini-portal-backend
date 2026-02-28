const db = require("../config/db");
const logger = require("../logger");

const fetchAllUsers = async () => {
  try {
    const res = await db.query("Select * from users");
    return res.rows;
  } catch (error) {
    logger.error(error);
  }
};

const createUser = async (user) => {
  const text = `INSERT INTO users (first_name, last_name, phone_number, email, role_id) VALUES ($1, $2, $3, $4, $5) RETURNING *`;
  const values = [
    user.firstName,
    user.lastName,
    user.phoneNumber,
    user.email,
    user.roleId,
  ];

  try {
    const res = await db.query(text, values);    

    return res.rows[0];
  } catch (error) {
    logger.error('Error creating user:',error.message);
    throw error;
  }
};

module.exports = { fetchAllUsers, createUser };
