import mongoose from 'mongoose';
import app from './app';

mongoose
  .connect('mongodb://127.0.0.1:27017/taskdb')
  .then(() => {
    console.log('MongoDB connecting');
    app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
  })
  .catch((error) => console.error(error));
