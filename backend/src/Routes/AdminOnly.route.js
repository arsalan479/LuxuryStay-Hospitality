import { Router } from "express";
import { isAdmin } from "../Middleware/isAdmin.middlware.js";
import {  deactivateStaff, getUsers, updateStaff } from "../Controller/AdminOnly.controller.js";


const adminonlyroute = Router();


adminonlyroute.get("/alluser",isAdmin,getUsers)
adminonlyroute.patch("/staffupdate/:id", isAdmin, updateStaff);
adminonlyroute.patch("/staffdeactivate/:id", isAdmin, deactivateStaff);


export default adminonlyroute