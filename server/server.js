import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const clientDistPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: { origin: "*" }
});

const PORT = process.env.PORT || 3001;

const EVENTS = [
    {
        id: 1,
        title: "Neon Nights: Cyberpunk Rave",
        date: "2025-12-15",
        time: "10:00 PM",
        venue: "Area 51 Warehouse, Bangalore",
        price: 2500,
        image: "https://images.unsplash.com/photo-1574169208507-84376194878b?q=80&w=1000",
        description: "Immerse yourself in a futuristic soundscape with top industrial techno DJs.",
        ticketsSold: 142,
        capacity: 200
    },
    {
        id: 2,
        title: "Sunset Rooftop Jazz",
        date: "2025-12-18",
        time: "06:00 PM",
        venue: "Skyline Lounge, Mumbai",
        price: 4000,
        image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1000",
        description: "Smooth jazz, craft cocktails, and the best view of the city.",
        ticketsSold: 45,
        capacity: 80
    },
    {
        id: 3,
        title: "Underground Comedy Bash",
        date: "2025-12-20",
        time: "08:30 PM",
        venue: "The Cellar, Delhi",
        price: 1500,
        image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=1000",
        description: "Prepare to laugh until it hurts with the city's rising comedy stars.",
        ticketsSold: 78,
        capacity: 100
    }
];

let REVIEWS = [
    { eventId: 1, userName: "CyberPunk99", rating: 5, comment: "Absolutely insane visuals!", date: new Date().toISOString() },
    { eventId: 2, userName: "JazzLover", rating: 4, comment: "Great drinks, but a bit crowded.", date: new Date().toISOString() }
];

app.get('/api/events', (req, res) => {
    res.json(EVENTS);
});

app.get('/api/events/:id', (req, res) => {
    const event = EVENTS.find(e => e.id === parseInt(req.params.id));
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
});

app.get('/api/reviews/:eventId', (req, res) => {
    const eventReviews = REVIEWS.filter(r => r.eventId === parseInt(req.params.eventId));
    res.json(eventReviews.reverse());
});

app.post('/api/reviews', (req, res) => {
    const { eventId, rating, comment, userName } = req.body;
    const newReview = {
        eventId: parseInt(eventId),
        rating,
        comment,
        userName,
        date: new Date().toISOString()
    };
    REVIEWS.push(newReview);
    res.json(newReview);
});

app.post('/api/bookings', (req, res) => {
    const { eventId, quantity } = req.body;
    const event = EVENTS.find(e => e.id === parseInt(eventId));

    if (!event) return res.status(404).json({ message: "Event not found" });
    if (event.ticketsSold + quantity > event.capacity) {
        return res.status(400).json({ message: "Not enough tickets available" });
    }

    event.ticketsSold += quantity;

    io.emit('ticketUpdate', {
        eventId: event.id,
        newCount: event.ticketsSold,
        message: `Just sold ${quantity} tickets for ${event.title}!`
    });

    res.json({ success: true, message: "Tickets booked!", remaining: event.capacity - event.ticketsSold });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
});

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
});

httpServer.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
