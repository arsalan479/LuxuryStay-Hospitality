import { Router } from "express";
import { createReservation } from "../Controller/Reservation.controller.js";
import {verifyToken} from "../Middleware/verifytoken.middlware.js"

const reservationRoute = Router();


reservationRoute.post("/createReservation/:roomId",verifyToken,createReservation)


export default reservationRoute;