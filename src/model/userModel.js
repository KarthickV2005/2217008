import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  url:{
    type:String,
    required: true
  },
  validity:{
    type:String,
    required: true
  },
  shortcode:{
    type:String,
    required: true,
  }
},{timestamps: true});

const User = mongoose.model('User', userSchema);
export default User;