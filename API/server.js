import express from 'express'
import mongoose from 'mongoose';
import bodyParser from 'express'
import userRouter from './routes/user.js'
import recipeRouter from './routes/recipe.js'
import cors from 'cors'
import { config } from 'dotenv';

const app = express();

config({path:'.env'})

app.use(bodyParser.json())
app.use(cors({
  origin:true,
  methods:["GET","POST","PUT","DELETE"],
  credentials:true
}))

app.use('/api',userRouter);

app.use('/api',recipeRouter);

mongoose
  .connect(process.env.MONGO_URI
    ,
    {
      dbName: "MERN_FOOD",
    }
  )
  .then(() => console.log("MongoDb Connected ..."))
  .catch((err) => console.log(err));

const port = process.env.PORT;

app.listen(port,()=>console.log(`Server is running on port  = ${port}`));


