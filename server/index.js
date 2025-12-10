import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*", // In production, restrict this to the client URL
        methods: ["GET", "POST"]
    }
});

const PORT = 3001;

// Mock Data State
let ticketSales = [
    { time: '10:00', sales: 12 },
    { time: '10:05', sales: 19 },
    { time: '10:10', sales: 3 },
    { time: '10:15', sales: 5 },
    { time: '10:20', sales: 2 }
];

let inventoryCount = 100;

// Socket Connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Send initial data
    socket.emit('initialData', { ticketSales, inventoryCount });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Simulate Real-time Data
setInterval(() => {
    const newSale = Math.floor(Math.random() * 5) + 1; // 1-5 tickets
    inventoryCount -= newSale;

    const now = new Date();
    const timeString = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

    const newDataPoint = { time: timeString, sales: newSale };
    ticketSales.push(newDataPoint);
    if (ticketSales.length > 20) ticketSales.shift(); // Keep last 20 points

    io.emit('ticketUpdate', {
        newSale: newDataPoint,
        inventoryCount,
        message: `${newSale} Tickets Reserved - Inventory Updated!`
    });

    console.log(`Emitted update: ${newSale} tickets sold at ${timeString}`);

}, 5000); // Update every 5 seconds

httpServer.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
