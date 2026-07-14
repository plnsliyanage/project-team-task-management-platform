import jwt from "jsonwebtoken";


export const authenticate = (req,res,next)=>{


    try{


        const token =
        req.headers.authorization?.split(" ")[1];



        if(!token){

            return res.status(401).json({
                message:"Access denied. Token missing"
            });

        }



        const decoded = jwt.verify(
            token,
            "SECRET_KEY"
        );



        req.user = decoded;


        next();



    }catch(error){


        res.status(401).json({
            message:"Invalid token"
        });


    }


};