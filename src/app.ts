import express, { Request, Response } from 'express';
import taskRoutes from './routes/TaskRoutes'; 


import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());


app.get('/', (req: Request, res: Response) => {
  res.send('API is working');
});
app.use('/api', taskRoutes);
export default app;
