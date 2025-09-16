import express from 'express';
import { connectDB } from './config/dbConnection.js';
import userRoute from './Routes/User.route.js';
connectDB();

const app = express();

app.use(express.json());

app.use('/auth',userRoute)

export default app;