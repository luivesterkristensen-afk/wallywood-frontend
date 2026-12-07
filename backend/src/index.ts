import express from 'express';
import userRouter from './routes/userRouter.js'
import authRouter from './routes/authRouter.js'
import genreRouter from './routes/genreRouter.js'
import posterRouter from './routes/posterRouter.js'
import cartlineRouter from './routes/cartlineRouter.js'
import userRatingRouter from './routes/userRatingRouter.js'
import cors from 'cors'

const app = express();
app.use(cors({ origin: 'http://127.0.0.1:5500' }))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/users', userRouter)
app.use('/genres', genreRouter)
app.use('/posters', posterRouter)
app.use('/auth', authRouter)
app.use('/cartlines', cartlineRouter)
app.use('/userRatings', userRatingRouter)


const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`Server kører på http://localhost:${port}`);
});