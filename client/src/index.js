import 'dotenv/config'; import express from 'express'; import mongoose from 'mongoose'; import cors from 'cors';
import authRoutes from './routes/auth.js'; import giftRoutes from './routes/gifts.js'; import contributionRoutes from './routes/contributions.js';
const app=express();app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'EverGift API'}));
app.use('/api/auth',authRoutes);app.use('/api/gifts',giftRoutes);app.use('/api/contributions',contributionRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Unexpected server error.'});});
const port=process.env.PORT||5000;
mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/evergift').then(()=>app.listen(port,()=>console.log(`EverGift API running on ${port}`))).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1);});
