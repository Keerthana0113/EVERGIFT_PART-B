import mongoose from 'mongoose';
const giftSchema = new mongoose.Schema({
  couple:{type:mongoose.Schema.Types.ObjectId,ref:'Couple',required:true,index:true},
  name:{type:String,required:true,trim:true}, description:{type:String,default:''}, image:{type:String,default:''},
  price:{type:Number,required:true,min:1}, category:{type:String,default:'Wedding essentials'},
  contributed:{type:Number,default:0,min:0}, status:{type:String,enum:['open','fully-funded','reserved'],default:'open'},
  createdAt:{type:Date,default:Date.now}
},{timestamps:true});
export default mongoose.model('Gift',giftSchema);
