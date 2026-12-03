import express from 'express';
import pool from './modules/db.js';
import errorHandler from './middleware/errorHandler.js';
import cardRouter from './routes/translate.js'

const app = express();
app.use(express.json());

app.use('/api/userCard', cardRouter);
app.use(errorHandler)



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});