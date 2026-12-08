import {Router} from 'express'; import Gift from '../models/Gift.js'; import Contribution from '../models/Contribution.js';
const router=Router();
router.post('/',async(req,res)=>{try{
 const {giftId,guestName,relation,amount,type}=req.body;
 if(!giftId||!guestName?.trim()||!relation||!['contribution','whole-gift'].includes(type))return res.status(400).json({message:'Please provide your name, relation and gift details.'});
 const gift=await Gift.findById(giftId);if(!gift)return res.status(404).json({message:'Gift not found.'});
 if(gift.status!=='open')return res.status(409).json({message:'This gift is no longer available.'});
 const value=type==='whole-gift'?gift.price:Math.floor(Number(amount));
 if(!Number.isFinite(value)||value<1)return res.status(400).json({message:'Enter a valid contribution amount.'});
 if(value>gift.price-gift.contributed)return res.status(400).json({message:'That amount is higher than the remaining gift balance.'});
 // Demo flow: this endpoint records a demo confirmation. Replace with verified gateway webhook before taking real payments.
 const contribution=await Contribution.create({couple:gift.couple,gift:gift._id,guestName:guestName.trim(),relation,amount:value,type,status:type==='whole-gift'?'reserved':'paid',paymentReference:'DEMO-'+Date.now()});
 gift.contributed+=value;if(type==='whole-gift')gift.status='reserved';else if(gift.contributed>=gift.price)gift.status='fully-funded';await gift.save();
 res.status(201).json({message:'Thank you for being part of their beautiful beginning!',contribution,gift});
 }catch(e){res.status(500).json({message:'Could not record your gift.'});}});
export default router;
