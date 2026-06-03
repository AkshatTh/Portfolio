//imports
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

//setting up express
const app = express();
app.use(cors());

//creating socket server and connecting to frontend
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors : {
        origin : "http://localhost:3000",
        methods : ["GET", "POST"]
    }
});


//actions when frontend connects
io.on('connection', (socket) => {
    console.log(`[SYS] user connected: ${socket.id}`);

    socket.on('disconnect', () => {
        console.log(`[SYS] user disconnected: ${socket.id}`);
    });
});


//running on port
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
    console.log(`[SERVER] Running on: ${PORT}`);
});