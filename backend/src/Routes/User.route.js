import { Router } from "express";
import {loginUser, registerUser } from "../Controller/User.controller.js";


const userRoute = Router();

userRoute.post("/register", registerUser)

userRoute.post('/login',loginUser)


export default userRoute;