import {Router} from 'express'; import Gift from '../models/Gift.js'; import Couple from '../models/Couple.js'; import Contribution from '../models/Contribution.js'; import auth from '../middleware/auth.js';
const router=Router();
router.get('/registry/:slug',async(req,res)=>{try{const couple=await Couple.findOne({slug:req.params.slug}).select('-password -email');if(!couple)return res.status(404).json({message:'Wedding registry not found.'});const gifts=await Gift.find({couple:couple._id}).sort({createdAt:-1});res.json({couple,gifts});}catch(e){res.status(500).json({message:'Could not load registry.'});}});
router.get('/search',async(req,res)=>{try{
 const brideName=(req.query.brideName||'').trim().replace(/\s+/g,' ');
 const groomName=(req.query.groomName||'').trim().replace(/\s+/g,' ');
 if(!brideName||!groomName)return res.status(400).json({message:'Please enter both the bride and groom names.'});
 // Match the complete registered names (case-insensitive), not partial name fragments.
 const escapeRegex=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const couple=await Couple.findOne({
   brideName:{$regex:`^${escapeRegex(brideName)}$`,$options:'i'},
   groomName:{$regex:`^${escapeRegex(groomName)}$`,$options:'i'}
 }).select('brideName groomName weddingDate venue slug');
 if(!couple)return res.status(404).json({message:"We couldn't find this wedding. Please enter the correct bride and groom names."});
 res.json(couple);
 }catch(e){res.status(500).json({message:'We could not search for this wedding. Please try again.'});}});
router.get('/',auth,async(req,res)=>res.json(await Gift.find({couple:req.couple.id}).sort({createdAt:-1})));
router.post('/',auth,async(req,res)=>{try{const {name,description,image,price,category}=req.body;if(!name||!price||Number(price)<=0)return res.status(400).json({message:'Gift name and a valid price are required.'});const gift=await Gift.create({couple:req.couple.id,name,description,image,price:Number(price),category});res.status(201).json(gift);}catch(e){res.status(500).json({message:'Could not add gift.'});}});
router.put('/:id',auth,async(req,res)=>{try{const gift=await Gift.findOneAndUpdate({_id:req.params.id,couple:req.couple.id},req.body,{new:true,runValidators:true});if(!gift)return res.status(404).json({message:'Gift not found.'});res.json(gift);}catch(e){res.status(400).json({message:'Could not update gift.'});}});
router.delete('/:id',auth,async(req,res)=>{const gift=await Gift.findOneAndDelete({_id:req.params.id,couple:req.couple.id});if(!gift)return res.status(404).json({message:'Gift not found.'});res.json({message:'Gift removed.'});});
router.get('/dashboard/summary',auth,async(req,res)=>{try{const [gifts,contributions]=await Promise.all([Gift.find({couple:req.couple.id}),Contribution.find({couple:req.couple.id}).populate('gift','name price').sort({createdAt:-1})]);const paid=contributions.filter(c=>c.status==='paid');res.json({gifts,contributions,totalGifts:gifts.length,fullyFunded:gifts.filter(g=>g.status==='fully-funded'||g.status==='reserved').length,totalCollected:paid.reduce((s,c)=>s+c.amount,0),contributors:new Set(paid.map(c=>c.guestName.toLowerCase())).size});}catch(e){res.status(500).json({message:'Could not load dashboard.'});}});
export default router;
