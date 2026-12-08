import mongoose from 'mongoose';
const contributionSchema = new mongoose.Schema({
  couple:{type:mongoose.Schema.Types.ObjectId,ref:'Couple',required:true,index:true},
  gift:{type:mongoose.Schema.Types.ObjectId,ref:'Gift',required:true},
  guestName:{type:String,required:true,trim:true}, relation:{type:String,required:true},
  amount:{type:Number,required:true,min:1}, type:{type:String,enum:['contribution','whole-gift'],required:true},
  status:{type:String,enum:['paid','reserved'],default:'paid'}, paymentReference:{type:String,default:'DEMO'}, createdAt:{type:Date,default:Date.now}
},{timestamps:true});
export default mongoose.model('Contribution',contributionSchema);
