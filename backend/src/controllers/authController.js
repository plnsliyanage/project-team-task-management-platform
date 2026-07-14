import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, Role } from "../models/index.js";


// REGISTER USER

export const register = async (req,res)=>{

    try{

        const {
            name,
            email,
            password,
            role_id
        } = req.body;


        // check existing user

        const existingUser = await User.findOne({
            where:{
                email
            }
        });


        if(existingUser){
            return res.status(400).json({
                message:"Email already exists"
            });
        }


        // hash password

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        // create user

        const user = await User.create({

            name,

            email,

            password:hashedPassword,

            role_id

        });


        res.status(201).json({

            message:"User registered successfully",

            user:{
                id:user.id,
                name:user.name,
                email:user.email
            }

        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};





// LOGIN USER

export const login = async(req,res)=>{


    try{


        const {
            email,
            password
        }=req.body;



        // find user

        const user = await User.findOne({

            where:{
                email
            },

            include:{
                model:Role
            }

        });



        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }



        // compare password


        const isMatch = await bcrypt.compare(

            password,

            user.password

        );



        if(!isMatch){

            return res.status(401).json({
                message:"Invalid password"
            });

        }




        // create JWT


        const token = jwt.sign(

            {
                id:user.id,

                role:user.Role.name

            },

            "SECRET_KEY",

            {
                expiresIn:"1d"
            }

        );



        res.json({

            message:"Login successful",

            token,


            user:{
                id:user.id,
                name:user.name,
                role:user.Role.name
            }

        });



    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }


};