import pool from './db.js'

async function createUser(firstName, lastName, language, userName, password) {
    const result = await pool.query(
    'INSERT INTO users (first_name, last_name, language, user_name, password) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [firstName, lastName, language, userName, password]
    );
    return result.rows[0];
}

async function getUserByUeserName(userName) {
    const result = await pool.query(
        `SELECT id, user_name, password FROM users WHERE user_name= $1`, [userName]
    );
    return result.rows[0];
}

export {createUser, getUserByUeserName}


