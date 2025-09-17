import { connectDB } from './config/dbConnection.js';
connectDB();
import express from 'express';
import userRoute from './Routes/User.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import roomRoute from './Routes/Room.route.js';
import reservationRoute from './Routes/Reservation.route.js';
import adminonlyroute from './Routes/AdminOnly.route.js';

const app = express();

app.use(cookieParser());
app.use(express.json());

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}))

//auth routes
app.use('/auth',userRoute)

//room routes
app.use('/room',roomRoute)

//reservation route
app.use('/reserve',reservationRoute)

//admin only routes
app.use('/admin',adminonlyroute)

export default app;