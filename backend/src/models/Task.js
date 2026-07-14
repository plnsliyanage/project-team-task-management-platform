import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";


const Task = sequelize.define("Task",{

id:{
type:DataTypes.INTEGER,
primaryKey:true,
autoIncrement:true
},

title:{
type:DataTypes.STRING,
allowNull:false
},

description:{
type:DataTypes.TEXT
},

status:{
type:DataTypes.ENUM(
"Pending",
"In Progress",
"Completed"
),
defaultValue:"Pending"
},

project_id:{
type:DataTypes.INTEGER,
allowNull:false
},

assigned_user_id:{
type:DataTypes.INTEGER
}


},{
tableName:"tasks",
timestamps:true
});


export default Task;