require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

const Pad = require('./models/Pad');

const app = express();
const server = http.createServer(app);

// Socket.io setup for real-time sync
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dontpadclone').then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));


// Get or create a pad
app.get('/api/pad/:path', async (req, res) => {
    try {
        const padPath = req.params.path.toLowerCase().trim();
        let pad = await Pad.findOne({ path: padPath });

        // Auto-create pad if it doesn't exist
        if (!pad) {
            pad = new Pad({ path: padPath, content: '' });
            await pad.save();
        }

        // Omit sensitive data if locked (handled later)
        if (pad.isLocked) {
            return res.json({
                isLocked: true,
                path: pad.path
            });
        }

        res.json(pad);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Socket.io logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-pad', async (path) => {
        socket.join(path);
        console.log(`User joined pad: ${path}`);
    });

    socket.on('edit-pad', async ({ path, content }) => {
        // Broadcast changes to other users in the same pad
        socket.to(path).emit('pad-updated', content);

        // Save to DB (In production, consider debouncing this heavily or putting it in Redis)
        try {
            await Pad.findOneAndUpdate({ path }, { content, updatedAt: Date.now() });
        } catch (err) {
            console.error('Error saving pad content:', err);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
