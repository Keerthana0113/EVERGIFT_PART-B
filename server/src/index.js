
import dns from 'node:dns';

// Fix Node.js DNS resolution for MongoDB Atlas
dns.setServers(['8.8.8.8', '8.8.4.4']);

import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import authRoutes from './routes/auth.js';
import giftRoutes from './routes/gifts.js';
import contributionRoutes from './routes/contributions.js';

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'https://evergift-part-iolmbmdgu-keerthana0113.vercel.app/couple/login'
}));

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'EverGift API'
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/gifts', giftRoutes);
app.use('/api/contributions', contributionRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: 'Unexpected server error.'
    });
});

const port = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(port, () => {
            console.log(`EverGift API running on ${port}`);
        });
    })
    .catch(error => {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    });
