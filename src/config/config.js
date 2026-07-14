import 'dotenv/config'

const MONGO_URI = process.env.MONGO_URI;

const PORT = process.env.PORT

if(!MONGO_URI){
    
}

export default {PORT, MONGO_URI};