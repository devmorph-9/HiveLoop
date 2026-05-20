import express, { type Request, type Response } from 'express';
import userRoute from './routes/routes.js';
import 'dotenv/config';

const app = express();
app.use(express.json());

const PORT = process.env.PORT ?? 6001;

app.get('/', (req: Request, res: Response) => {
  console.log('connect');
  res.json({ message: 'hello' });
});

app.use('/api/v1', userRoute);

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
