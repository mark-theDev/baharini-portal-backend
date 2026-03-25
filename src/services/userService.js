const db = require("../config/db");
const logger = require("../logger");

const fetchAllUsers = async () => {
  try {
    const res = await db.query(
      "SELECT * FROM users ORDER BY created_at DESC",
    );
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
    logger.error("Error creating user:", error.message);
    throw error;
  }
};

const updateUser = async (id, userData) => {
  const { firstName, lastName, email, phoneNumber } = userData;
  try {
    const text = `
      UPDATE users
      SET first_name = $1,
          last_name = $2,
          email = $3,
          phone_number = $4 
          WHERE id=$5 
          RETURNING *`;

    const values = [firstName, lastName, email, phoneNumber, id];

    const response = await db.query(text, values);

    return response.rows[0];
  } catch (error) {
    logger.error(error.message);
    throw error;
  }
};

module.exports = { fetchAllUsers, createUser, updateUser };
