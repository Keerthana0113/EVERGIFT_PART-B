import mongoose from 'mongoose';
const coupleSchema = new mongoose.Schema({
  brideName:{type:String,required:true,trim:true}, groomName:{type:String,required:true,trim:true},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true}, password:{type:String,required:true},
  weddingDate:{type:Date,required:true}, venue:{type:String,default:''}, slug:{type:String,unique:true},
  createdAt:{type:Date,default:Date.now}
},{timestamps:true});
export default mongoose.model('Couple',coupleSchema);
