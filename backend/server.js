import dotenv from 'dotenv';
dotenv.config();
import http from 'http';
import app from './src/app.js';

const server = http.createServer(app);


server.listen(process.env.PORT,()=>{
    console.log("Server is running on port",process.env.PORT);
})