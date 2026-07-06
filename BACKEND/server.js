import e from 'express';
const app = e();
import dotenv from'dotenv';
import respieRouter from './routes/recipe.js';
import { db } from './config/connectionDB.js';
import cors from 'cors';
import { userRouter } from './routes/user.js';
dotenv.config();
const PORT = process.env.PORT || 3000;
db()
app.use(e.json());
app.use(cors());
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.use('/recipes', respieRouter);
app.use('/user', userRouter);
app.use('/public/images', e.static('public/images'));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
