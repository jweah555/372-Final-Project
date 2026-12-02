import express from 'express';
import pool from './modules/db.js'

const app = express();
app.use(express.json());

await pool.query('SELECT 1');
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});