import express from 'express';
import pool from './modules/db.js';
import session from 'express-session';
import errorHandler from './middleware/errorHandler.js';
import cardRouter from './routes/translate.js';
import authRouter from './routes/auth.js';

if (!process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set');
}


const app = express();
app.use(express.json());


app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  }
}));
app.use('/api/userCard', cardRouter);
app.use('/api/auth', authRouter)
app.use(errorHandler)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});