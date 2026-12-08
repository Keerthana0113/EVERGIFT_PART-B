import jwt from 'jsonwebtoken';
export default function auth(req,res,next){
  const token=req.headers.authorization?.split(' ')[1];
  if(!token) return res.status(401).json({message:'Please sign in to continue.'});
  try{req.couple=jwt.verify(token,process.env.JWT_SECRET);next();}
  catch{return res.status(401).json({message:'Your session has expired. Please sign in again.'});}
}
