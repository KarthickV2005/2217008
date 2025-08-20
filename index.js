import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/config/dbconnect.js';
import router from './src/router/router.js';

dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;  
connectDB();

app.use('/api', router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});