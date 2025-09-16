import { Router } from "express";
import { getUsers, loginUser, registerUser } from "../Controller/User.controller.js";
import { verifyToken } from "../Middleware/verifytoken.middlware.js";


const userRoute = Router();

userRoute.post("/register", registerUser)

userRoute.post('/login',loginUser)

userRoute.get('/getuser',verifyToken, getUsers)

export default userRoute;