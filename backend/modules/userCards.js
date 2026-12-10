import pool from './db.js'

async function createCard(user_id, phrase, translation, language) {
    const result = await pool.query(
    'INSERT INTO card (user_id, phrase, translation, language)  VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, phrase, translation, language]
    );
    return result.rows[0];
}

// async function createUser(firstName, lastName, language, userName, password) {
//     const result = await pool.query(
//     'INSERT INTO users (first_name, last_name, language, user_name, password) VALUES ($1, $2, $3, $4, $5) RETURNING *',
//     [firstName, lastName, language, userName, password]
//     );
//     return result.rows[0];
// }

async function getAllCards() {
  const result = await pool.query('SELECT * FROM card;');
  return result.rows;
}

async function getAllUsers() {
  const result = await pool.query('SELECT * FROM users;');
  return result.rows;
}

async function getCardsByUserId(id) {
  const result = await pool.query('SELECT id, phrase, translation, language FROM card WHERE user_id = $1;', [id]);
  return result.rows;
}

async function getCardsByUserIdAndLanguage(language, user_id) {
  const result = await pool.query('SELECT user_id, phrase, translation, language FROM card WHERE language = $1 AND user_id = $2;',[language, user_id]);
  return result.rows;
}

async function updateCard(id, phrase, translation, language) {
    const result = await pool.query(
        'UPDATE card SET phrase = $1 , translation = $2, language = $3 WHERE id = $4 RETURNING *',
        [phrase, translation, language, id]
    );
    return result.rows[0];
}

async function updateUser(first_name, last_name, language, id) {
    const result = await pool.query(
        'UPDATE users SET first_name = $1 , last_name = $2, language = $3 WHERE id = $4 RETURNING *',
        [first_name, last_name, language, id]
    );
    return result.rows[0];
}

async function deleteCard(id) {
    const result = await pool.query('DELETE FROM card WHERE id = $1', [id]);
    return  result.rows[0];
}

async function deleteUser(id) {
    await pool.query('DELETE FROM card WHERE user_id = $1', [id]);
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *' , [id])
    return  result.rows[0];
}

export {createCard, getAllUsers, getAllCards, getCardsByUserId,  getCardsByUserIdAndLanguage, updateCard, updateUser, deleteCard, deleteUser}






