import { User } from "../Models/User.js";
import jwt from 'jsonwebtoken'

export const Authenticate = async (req,res,next) => {

    const token = req.header('Auth');

    try {
          if(!token) return res.json({message:" Login First ...  "});
           
          const decoded = jwt.verify(token,process.env.JWT);

       

        const id = decoded.userId;

        let user = await User.findById(id);


        if(!user) return res.json({message :"User Not Exist"});

        req.user = user;

      next();
    } catch (error) {
         res.json({message:error})
    }

  




}


