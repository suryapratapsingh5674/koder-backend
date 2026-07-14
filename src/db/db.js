import  config  from '../config/config.js';
import mongoose from 'mongoose';

const MONGO_URI = config.MONGO_URI;

const connectDb = async ()=>{
    try {
     await mongoose.connect(MONGO_URI);
     console.log('connect to db.')   
    } catch (err) {
        console.error(err);
    }
}

export default connectDb;