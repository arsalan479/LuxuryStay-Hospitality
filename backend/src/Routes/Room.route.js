import { Router } from "express";
import { createRoom, getRooms, updateRoomStatus } from "../Controller/Room.controller.js";


const roomRoute = Router();

roomRoute.post("/createRoom", createRoom);
roomRoute.get("/getallroom", getRooms);
roomRoute.put("/updateroomstatus/:id", updateRoomStatus);



export default roomRoute