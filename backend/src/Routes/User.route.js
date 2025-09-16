import { Router } from "express";
import { registerUser } from "../Controller/User.controller.js";


const userRoute = Router();

userRoute.post("/register", registerUser)


export default userRoute;