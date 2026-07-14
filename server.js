import config from './src/config/config.js';
import app from './src/app.js'
import connectDb from './src/db/db.js';


const PORT = config.PORT;

connectDb();

app.listen(PORT, ()=>{
    console.log('server is running on PORT: ', PORT);
})