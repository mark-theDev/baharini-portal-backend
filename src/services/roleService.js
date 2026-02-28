const db = require('../config/db');

const fetchAllRoles = async () => {
    try {
        const result = await db.query('Select * from roles Order By id ASC');
        return result.rows;
    } catch (error) {
        throw new error;
    }
} 

module.exports = { fetchAllRoles };