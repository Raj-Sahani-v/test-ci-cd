import express from 'express';
import { sum } from './sum.js';

const app = express();

app.get('/', (req, res) => {
    console.log(sum(5, 10)); // Example usage of the sum function
  res.send('Hello, World!');
  
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});