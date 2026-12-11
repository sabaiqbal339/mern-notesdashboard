import express from 'express';
import notesRoute from './routes/notesRoutes.js'
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';
import cors from 'cors'
import path from 'path'

const app = express();
const PORT = process.env.PORT || 5001;
const dirname = path.resolve();

dotenv.config();

if(process.env.NODE_ENV !== 'production'){
    app.use(cors({
    origin:'http://localhost:5173  '
}))
}

app.use(express.json());
app.use(rateLimiter);


app.use('/api/notes',notesRoute);

if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(dirname,'../frontend/dist')));
app.get('*',(req,res) => {
res.sendFile(path.join(dirname,'../frontend','dist','index.html'))
})
}

connectDB().then(() => {
app.listen(PORT,() => {
console.log("hello MERN Stack world");
}); 
});



