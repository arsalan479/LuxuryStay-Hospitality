import { connectDB } from './config/dbConnection.js';
connectDB();
import express from 'express';
import userRoute from './Routes/User.route.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(cookieParser());
app.use(express.json());

app.use('/auth',userRoute)

export default app;