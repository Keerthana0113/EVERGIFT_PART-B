import {Router} from 'express'; import bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken';
import Couple from '../models/Couple.js';
const router=Router();
const slugify=s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
router.post('/register',async(req,res)=>{try{
 const {brideName,groomName,email,password,weddingDate,venue}=req.body;
 if(!brideName||!groomName||!email||!password||!weddingDate) return res.status(400).json({message:'Please complete all required fields.'});
 if(password.length<8) return res.status(400).json({message:'Password must contain at least 8 characters.'});
 if(await Couple.findOne({email})) return res.status(409).json({message:'An account with this email already exists.'});
 const couple=await Couple.create({brideName,groomName,email,password:await bcrypt.hash(password,12),weddingDate,venue,slug:`${slugify(brideName)}-${slugify(groomName)}-${Math.random().toString(36).slice(2,6)}`});
 const token=jwt.sign({id:couple._id},process.env.JWT_SECRET,{expiresIn:'7d'});
 res.status(201).json({token,couple:{id:couple._id,brideName,groomName,email,weddingDate,venue,slug:couple.slug}});
 }catch(e){res.status(500).json({message:'Could not create account.',error:e.message});}});
router.post('/login',async(req,res)=>{try{
 const {email,password}=req.body; const couple=await Couple.findOne({email});
 if(!couple||!await bcrypt.compare(password||'',couple.password)) return res.status(401).json({message:'Incorrect email or password.'});
 const token=jwt.sign({id:couple._id},process.env.JWT_SECRET,{expiresIn:'7d'});
 res.json({token,couple:{id:couple._id,brideName:couple.brideName,groomName:couple.groomName,email:couple.email,weddingDate:couple.weddingDate,venue:couple.venue,slug:couple.slug}});
 }catch(e){res.status(500).json({message:'Unable to sign in.'});}});
export default router;
