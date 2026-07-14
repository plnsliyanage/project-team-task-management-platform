import express from "express";

import {
authenticate
} from "../middleware/authMiddleware.js";


import {
authorize
} from "../middleware/roleMiddleware.js";


const router=express.Router();



router.get(
"/admin",
authenticate,
authorize("ADMIN"),
(req,res)=>{


res.json({
message:"Welcome Admin"
});


});



router.get(
"/manager",
authenticate,
authorize(
"ADMIN",
"PROJECT_MANAGER"
),

(req,res)=>{


res.json({
message:"Welcome Manager"
});


});



router.get(
"/member",

authenticate,

authorize(
"TEAM_MEMBER"
),

(req,res)=>{


res.json({
message:"Welcome Team Member"
});


});



export default router;