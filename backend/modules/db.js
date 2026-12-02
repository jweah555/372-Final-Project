import pg from 'pg';
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

await pool.query(`
CREATE TABLE IF NOT EXISTS users(
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(20) NOT NULL,
  last_name VARCHAR(20) NOT NULL,
  language VARCHAR(20),
  user_name VARCHAR(50),
  password VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS card(
  id SERIAL PRIMARY KEY, 
  user_id INTEGER NOT NULL REFERENCES users(id),
  phrase TEXT NOT NULL,
  translation TEXT NOT NULL,
  language VARCHAR NOT NULL);
`);

export default pool;